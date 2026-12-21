import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../[...path]";

export default function adminLogout(req: VercelRequest, res: VercelResponse) {
  req.url = "/api/admin/logout";
  return handler(req, res);
}
