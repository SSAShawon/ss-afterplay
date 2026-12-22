import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleApiRequest } from "../server/apiHandler.js";

export default function timelineRoute(req: VercelRequest, res: VercelResponse) {
  return handleApiRequest(req, res, "content/timeline");
}
