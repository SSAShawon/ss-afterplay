import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleApiRequest } from "../../../../server/apiHandler.js";

export default function adminContentItemRoute(req: VercelRequest, res: VercelResponse) {
  const kind = typeof req.query.kind === "string" ? req.query.kind : "";
  const id = typeof req.query.id === "string" ? req.query.id : "";
  return handleApiRequest(req, res, `admin/content/${kind}/${encodeURIComponent(id)}`);
}
