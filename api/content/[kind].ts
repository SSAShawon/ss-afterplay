import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleApiRequest } from "../../server/apiHandler.js";

export default function contentRoute(req: VercelRequest, res: VercelResponse) {
  const kind = typeof req.query.kind === "string" ? req.query.kind : "";
  return handleApiRequest(req, res, `content/${kind}`);
}
