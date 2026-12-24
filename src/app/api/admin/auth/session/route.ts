import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromRequest } from "@/lib/server/adminSession";

export async function GET(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    session: {
      email: session.email,
      name: session.name,
      role: session.role,
      roleLabel: session.roleLabel,
      loggedInAt: session.loggedInAt,
    },
  });
}
