import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../../[...path]";

export default function adminGame(req: VercelRequest, res: VercelResponse) {
  const slug = typeof req.query.slug === "string" ? req.query.slug : "";
  req.url = `/api/admin/games/${encodeURIComponent(slug)}`;
  return handler(req, res);
}
