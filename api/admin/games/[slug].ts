import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleApiRequest } from "../../../server/apiHandler.js";

export default function adminGame(req: VercelRequest, res: VercelResponse) {
  const slug = typeof req.query.slug === "string" ? req.query.slug : "";
  return handleApiRequest(req, res, `admin/games/${slug}`);
}
