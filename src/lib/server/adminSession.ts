import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import type { AdminRole } from "@/lib/adminRole";
import { getRoleLabel } from "@/lib/adminRole";

export const ADMIN_SESSION_COOKIE = "cj_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SignedAdminSession {
  email: string;
  name: string;
  role: AdminRole;
  roleLabel: string;
  loggedInAt: string;
  exp: number;
}

function getSigningSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 16) return explicit;
  // Derived fallback so sessions remain valid in deployments before ADMIN_SESSION_SECRET is set
  const base =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    "cabjatra-dev-ephemeral-session-key";
  return crypto
    .createHash("sha256")
    .update(`cj-session-v1:${base}`)
    .digest("hex");
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

function signPayload(encodedPayload: string): string {
  return base64UrlEncode(
    crypto
      .createHmac("sha256", getSigningSecret())
      .update(encodedPayload)
      .digest()
  );
}

export function createAdminSessionToken(params: {
  email: string;
  role: AdminRole;
}): { token: string; session: SignedAdminSession } {
  const nowSec = Math.floor(Date.now() / 1000);
  const roleLabel = getRoleLabel(params.role);
  const session: SignedAdminSession = {
    email: params.email,
    name: roleLabel,
    role: params.role,
    roleLabel,
    loggedInAt: new Date().toISOString(),
    exp: nowSec + SESSION_MAX_AGE_SECONDS,
  };
  const encoded = base64UrlEncode(JSON.stringify(session));
  const sig = signPayload(encoded);
  return { token: `${encoded}.${sig}`, session };
}

export function verifyAdminSessionToken(
  token?: string | null
): SignedAdminSession | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = signPayload(encoded);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded)) as SignedAdminSession;
    const nowSec = Math.floor(Date.now() / 1000);
    if (!parsed || typeof parsed.exp !== "number" || parsed.exp <= nowSec) {
      return null;
    }
    const role: AdminRole =
      parsed.role === "super_admin" ? "super_admin" : "customer_service";
    return {
      email: String(parsed.email ?? ""),
      name: String(parsed.name ?? getRoleLabel(role)),
      role,
      roleLabel: getRoleLabel(role),
      loggedInAt: String(parsed.loggedInAt ?? ""),
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

export function getAdminSessionFromRequest(
  req: NextRequest
): SignedAdminSession | null {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export function setAdminSessionCookie(
  res: NextResponse,
  token: string,
  remember: boolean
): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: SESSION_MAX_AGE_SECONDS } : {}),
  });
}

export function clearAdminSessionCookie(res: NextResponse): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
