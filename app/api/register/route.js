import { NextResponse } from "next/server";

// Mock auth endpoint, see app/api/login/route.js for context.
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { email, full_name } = body || {};

  if (!email) {
    return NextResponse.json({ detail: "Email is required" }, { status: 400 });
  }

  return NextResponse.json({
    token: "mock-token",
    user: {
      id: 1,
      email,
      full_name: full_name || email.split("@")[0],
      is_active: true,
      is_staff: false,
    },
  });
}
