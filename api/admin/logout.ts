import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../[...path]";

export default function adminLogout(req: VercelRequest, res: VercelResponse) {
  return handler(req, res, "admin/logout");
}
