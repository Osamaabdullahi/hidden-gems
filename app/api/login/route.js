import { NextResponse } from "next/server";

// Mock auth endpoint. This app was built against a separate backend
// (see README.md) that isn't part of this repo, so this always succeeds
// with a fake session — good enough for local browsing/demo purposes.
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { email } = body || {};

  if (!email) {
    return NextResponse.json({ detail: "Email is required" }, { status: 400 });
  }

  return NextResponse.json({
    token: "mock-token",
    user: {
      id: 1,
      email,
      full_name: email.split("@")[0],
      is_active: true,
      is_staff: false,
    },
  });
}
