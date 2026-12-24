export type AdminRole = "customer_service" | "super_admin";

export const ADMIN_AUTH_KEY = "cabjatra_admin_auth";

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
  roleLabel: string;
  loggedInAt: string;
  remember?: boolean;
}

export function isSuperAdmin(role?: string | null): boolean {
  return role === "super_admin";
}

export function getRoleLabel(role?: AdminRole | string | null): string {
  return role === "super_admin" ? "Super Admin" : "Customer Service";
}

export function getStoredAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const role: AdminRole =
      parsed?.role === "super_admin" ? "super_admin" : "customer_service";
    return {
      email: String(parsed?.email ?? ""),
      name: String(parsed?.name ?? getRoleLabel(role)),
      role,
      roleLabel: getRoleLabel(role),
      loggedInAt: String(parsed?.loggedInAt ?? ""),
      remember: Boolean(parsed?.remember),
    };
  } catch {
    return null;
  }
}

export function maskPhone(phone?: string | null): string {
  if (!phone) return "";
  const raw = String(phone).trim();
  if (!raw) return "";
  // If already masked, return as-is
  if (raw.includes("*")) return raw;

  const digits = raw.replace(/\D/g, "");
  if (digits.length <= 4) return "*".repeat(raw.length);

  const last4 = digits.slice(-4);
  if (raw.startsWith("+91") && digits.length >= 12) {
    return `+91 ******${last4}`;
  }
  if (raw.startsWith("+")) {
    return `${raw.slice(0, 3)} ${"*".repeat(Math.max(4, digits.length - 6))}${last4}`;
  }
  return `${"*".repeat(Math.max(4, digits.length - 4))}${last4}`;
}

export function maskEmail(email?: string | null): string {
  if (!email) return "";
  const raw = String(email).trim();
  if (!raw) return "";
  if (raw.includes("*")) return raw;

  const parts = raw.split("@");
  if (parts.length !== 2) return "****";
  const [local, domain] = parts;
  if (local.length <= 1) return `*@${domain}`;
  if (local.length <= 3) return `${local[0]}**@${domain}`;
  return `${local[0]}${"*".repeat(Math.min(6, local.length - 1))}@${domain}`;
}

export function formatPhoneForRole(
  phone?: string | null,
  role?: AdminRole | string | null
): string {
  if (!phone) return "";
  return isSuperAdmin(role) ? String(phone) : maskPhone(phone);
}

export function formatEmailForRole(
  email?: string | null,
  role?: AdminRole | string | null
): string {
  if (!email) return "";
  return isSuperAdmin(role) ? String(email) : maskEmail(email);
}

/**
 * Formats any booking / draft identifier cleanly as CJ-XXXX or CB-XXXX (digits only, never DR- or hex letters).
 */
export function formatBookingCode(
  referenceCode?: string | null,
  fallbackSeed?: string | null
): string {
  const ref = String(referenceCode ?? "").trim().toUpperCase();
  if (/^(CJ|CB)-\d+$/.test(ref)) {
    return ref;
  }
  const drDigits = ref.match(/^[A-Z]+-(\d+)$/);
  if (drDigits) {
    return `CJ-${drDigits[1]}`;
  }
  const seed = String(fallbackSeed ?? ref ?? "1000");
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const numeric = 1000 + (hash % 9000);
  return `CJ-${numeric}`;
}
