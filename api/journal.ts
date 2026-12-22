import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleApiRequest } from "../server/apiHandler.js";

export default function journalRoute(req: VercelRequest, res: VercelResponse) {
  return handleApiRequest(req, res, "content/journal");
}
