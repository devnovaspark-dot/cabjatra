import { NextRequest, NextResponse } from "next/server";
import type { AdminRole } from "@/lib/adminRole";
import {
  createAdminSessionToken,
  safeEqualString,
  setAdminSessionCookie,
} from "@/lib/server/adminSession";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const requestedRole: AdminRole =
      body.role === "super_admin" ? "super_admin" : "customer_service";
    const remember = Boolean(body.remember ?? true);

    if (!email || !password || password.length < 6) {
      return NextResponse.json(
        { error: "Please enter a valid email and password (min 6 characters)." },
        { status: 400 }
      );
    }

    // If role-specific credentials are configured in environment variables, enforce exact match
    if (requestedRole === "super_admin") {
      const envEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
      const envPassword = process.env.SUPER_ADMIN_PASSWORD;
      if (envPassword) {
        const emailOk = !envEmail || safeEqualString(email, envEmail);
        const passOk = safeEqualString(password, envPassword);
        if (!emailOk || !passOk) {
          return NextResponse.json(
            { error: "Invalid Super Admin credentials." },
            { status: 401 }
          );
        }
      }
    } else {
      const envEmail = process.env.CS_ADMIN_EMAIL?.trim().toLowerCase();
      const envPassword = process.env.CS_ADMIN_PASSWORD;
      if (envPassword) {
        const emailOk = !envEmail || safeEqualString(email, envEmail);
        const passOk = safeEqualString(password, envPassword);
        if (!emailOk || !passOk) {
          return NextResponse.json(
            { error: "Invalid Customer Service credentials." },
            { status: 401 }
          );
        }
      }
    }

    const { token, session } = createAdminSessionToken({
      email,
      role: requestedRole,
    });

    const res = NextResponse.json({
      authenticated: true,
      session: {
        email: session.email,
        name: session.name,
        role: session.role,
        roleLabel: session.roleLabel,
        loggedInAt: session.loggedInAt,
        remember,
      },
    });
    setAdminSessionCookie(res, token, remember);
    return res;
  } catch (err) {
    console.error("[api/admin/auth/login POST]", err);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
