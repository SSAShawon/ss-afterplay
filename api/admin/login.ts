import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../[...path]";

export default function adminLogin(req: VercelRequest, res: VercelResponse) {
  return handler(req, res, "admin/login");
}
