import { NextResponse } from "next/server";

const expiredCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  expires: new Date(0),
  maxAge: 0,
} as const;

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.set("next-auth.session-token", "", expiredCookieOptions);
  response.cookies.set(
    "__Secure-next-auth.session-token",
    "",
    expiredCookieOptions
  );

  response.headers.set("Cache-Control", "no-store");

  return response;
}
