import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../[...path]";

export default function adminLogin(req: VercelRequest, res: VercelResponse) {
  req.url = "/api/admin/login";
  return handler(req, res);
}
