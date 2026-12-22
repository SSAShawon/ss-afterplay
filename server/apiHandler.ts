import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getDatabase } from "./mongo.js";
import { clearAdminCookie, hasAdminConfig, isAdminRequest, setAdminCookie, verifyAdminPassword } from "./adminAuth.js";


function json(res: VercelResponse, status: number, body: unknown) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}
function sameOrigin(req: VercelRequest) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
function safeDocument(document: Record<string, unknown>) {
  const { _id: _idIgnored, ...rest } = document;
  return rest;
}

export async function handleApiRequest(req: VercelRequest, res: VercelResponse, explicitPath?: string) {
  const url = new URL(req.url || "/api", `https://${req.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean).slice(1); // Remove `api`.
  const path = explicitPath ?? parts.join("/");
  const method = req.method || "GET";

  if (method === "OPTIONS") {
    res.setHeader("Allow", "GET, POST, PUT, DELETE, OPTIONS");
    return res.status(204).end();
  }
  if ((method === "POST" || method === "PUT" || method === "DELETE") && !sameOrigin(req)) {
    return json(res, 403, { error: "Request origin was rejected." });
  }

  try {
    if (path.startsWith("content/") && method === "GET") {
      const kind = path.slice("content/".length);
      if (!["characters", "memories", "journal", "timeline"].includes(kind)) return json(res, 404, { error: "Content type not found." });
      const db = await getDatabase();
      const stored = await db.collection("site_content").find({ kind }, { projection: { _id: 0 } }).toArray();
      const hiddenIds = stored.filter((entry) => entry.deleted === true || entry.published === false).map((entry) => entry.id);
      const entries = stored.filter((entry) => entry.deleted !== true && entry.published !== false);
      return json(res, 200, { entries, hiddenIds });
    }

    if (path === "games" && method === "GET") {
      const db = await getDatabase();
      const records = await db.collection("games").find({}, { projection: { _id: 0 } }).toArray();
      const hiddenSlugs = records.filter((record) => record.deleted === true || record.published === false).map((record) => record.slug).filter((slug): slug is string => typeof slug === "string");
      const games = records.filter((record) => record.published === true && record.deleted !== true).map((record) => safeDocument(record as Record<string, unknown>));
      return json(res, 200, { games, hiddenSlugs });
    }

    if (path === "admin/login" && method === "POST") {
      if (!hasAdminConfig()) return json(res, 503, { error: "Admin backend is not configured yet. Set the required server environment variables." });
      const password = typeof req.body?.password === "string" ? req.body.password : "";
      if (!verifyAdminPassword(password)) return json(res, 401, { error: "Password does not match." });
      setAdminCookie(res);
      return json(res, 200, { ok: true });
    }

    if (path === "admin/logout" && method === "POST") {
      clearAdminCookie(res);
      return json(res, 200, { ok: true });
    }

    if (path.startsWith("admin/")) {
      if (!hasAdminConfig()) return json(res, 503, { error: "Admin backend is not configured yet." });
      if (!isAdminRequest(req)) return json(res, 401, { error: "Sign in to manage the archive." });
      const db = await getDatabase();
      const collection = db.collection("games");
      const contentMatch = path.match(/^admin\/content\/(characters|memories|journal|timeline)$/);
      if (contentMatch) {
        const content = db.collection("site_content");
        const kind = contentMatch[1];
        if (method === "GET") {
          const entries = await content.find({ kind, deleted: { $ne: true } }, { projection: { _id: 0 } }).sort({ updatedAt: -1 }).toArray();
          return json(res, 200, { entries });
        }
        if (method === "POST") {
          const data = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
          const title = typeof data.title === "string" ? data.title.trim() : "";
          const id = typeof data.id === "string" ? data.id.trim().toLowerCase() : "";
          if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return json(res, 400, { error: "Add a title and a URL-safe ID." });
          const entry = { ...data, id, title, kind, published: data.published !== false, updatedAt: new Date().toISOString(), deleted: false };
          await content.updateOne({ kind, id }, { $set: entry, $setOnInsert: { createdAt: entry.updatedAt } }, { upsert: true });
          return json(res, 200, { entry });
        }
        if (method === "DELETE") {
          const id = typeof req.body?.id === "string" ? req.body.id.trim() : "";
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return json(res, 400, { error: "A valid entry ID is required." });
          const result = await content.updateOne({ kind, id }, { $set: { deleted: true, published: false, updatedAt: new Date().toISOString() } });
          if (!result.matchedCount) return json(res, 404, { error: "Entry not found." });
          return json(res, 200, { ok: true });
        }
      }

      if (path === "admin/games" && method === "GET") {
        const records = await collection.find({}, { projection: { _id: 0 } }).sort({ updatedAt: -1, title: 1 }).toArray();
        return json(res, 200, { games: records.map((record) => safeDocument(record as Record<string, unknown>)) });
      }

      if (path === "admin/games" && (method === "POST" || method === "PUT")) {
        const record = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
        const slug = typeof record.slug === "string" ? record.slug.trim().toLowerCase() : "";
        const title = typeof record.title === "string" ? record.title.trim() : "";
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title) {
          return json(res, 400, { error: "Add a title and a URL-safe slug (lowercase letters, numbers, hyphens)." });
        }
        const now = new Date().toISOString();
        const document = { ...record, slug, title, deleted: false, updatedAt: now, published: record.published === true };
        await collection.updateOne({ slug }, { $set: document, $setOnInsert: { createdAt: now } }, { upsert: true });
        return json(res, 200, { game: document });
      }

      const match = path.match(/^admin\/games\/([^/]+)$/);
      if (match && method === "DELETE") {
        const slug = decodeURIComponent(match[1]);
        const result = await collection.updateOne(
          { slug },
          { $set: { deleted: true, published: false, updatedAt: new Date().toISOString() }, $setOnInsert: { slug, createdAt: new Date().toISOString() } },
          { upsert: true },
        );
        return json(res, 200, { ok: true, matched: result.matchedCount > 0 });
      }
    }

    res.setHeader("Allow", "GET, POST, PUT, DELETE, OPTIONS");
    return json(res, 404, { error: "API route not found." });
  } catch (error) {
    console.error("SS Afterplay API error", error);
    return json(res, 500, { error: "The archive service is temporarily unavailable. Check MongoDB configuration and try again." });
  }
}
