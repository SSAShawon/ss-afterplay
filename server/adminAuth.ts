import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";

const COOKIE_NAME = "ss_afterplay_admin";
const SESSION_SECONDS = 60 * 60 * 12;

function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "")
    .update(value)
    .digest("base64url");
}
function safeEqual(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}
export function hasAdminConfig() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET && process.env.MONGODB_URI);
}
export function verifyAdminPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  return Boolean(expected && safeEqual(password, expected));
}
export function setAdminCookie(res: VercelResponse) {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = String(expires);
  const cookie = `${COOKIE_NAME}=${payload}.${sign(payload)}; HttpOnly; Path=/api/admin; SameSite=Strict; Max-Age=${SESSION_SECONDS}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
  res.setHeader("Set-Cookie", cookie);
}
export function clearAdminCookie(res: VercelResponse) {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; HttpOnly; Path=/api/admin; SameSite=Strict; Max-Age=0${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
}
export function isAdminRequest(req: VercelRequest) {
  const cookieHeader = req.headers.cookie || "";
  const cookie = cookieHeader.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${COOKIE_NAME}=`));
  if (!cookie) return false;
  const value = cookie.slice(COOKIE_NAME.length + 1);
  const [expires, signature] = value.split(".");
  if (!expires || !signature || Number(expires) <= Date.now() / 1000) return false;
  return safeEqual(signature, sign(expires));
}
