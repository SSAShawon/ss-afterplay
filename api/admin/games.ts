import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../[...path]";

export default function adminGames(req: VercelRequest, res: VercelResponse) {
  req.url = "/api/admin/games";
  return handler(req, res);
}
