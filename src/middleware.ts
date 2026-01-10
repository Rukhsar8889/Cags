import { NextRequest, NextResponse } from "next/server";

const BLOCKED = new Set(["TR"]);

// 1. List of pages to protect
const PROTECTED_PAGES = [
  "/dashboard",
  "/dashboard/get_contacts",
  "/dashboard/tracking",
  "/dashboard/uploads",
];

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_next/data|favicon.ico|api|blocked|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)",
  ],
};

export function middleware(req: NextRequest) {
  // --- YOUR ORIGINAL CODE START (NO ALTERATIONS) ---
  const country = 
    req.headers.get("x-country-code")?.toUpperCase() || 
    req.headers.get("CF-IPCountry")?.toUpperCase() || 
    req.headers.get("x-vercel-ip-country")?.toUpperCase() || 
    req.headers.get("x-geoip-country")?.toUpperCase() || 
    req.headers.get("CloudFront-Viewer-Country")?.toUpperCase() || 
    "";

  console.log('=== COUNTRY BLOCKING DEBUG ===');
  console.log('Detected country code:', country || 'NOT DETECTED');
  console.log('Request URL:', req.url);
  console.log('User IP:', req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown');
  
  const headersObj: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headersObj[key] = value;
  });
  console.log('All headers:', headersObj);
  console.log('=============================');

  if (BLOCKED.has(country)) {
    console.log(`🚫 BLOCKED: Access from ${country} (Turkey) redirected to /blocked`);
    return NextResponse.redirect(new URL("/blocked", req.url));
  }
  // --- YOUR ORIGINAL CODE END ---

  // --- LOGIN PROTECTION LOGIC ---
  const { pathname } = req.nextUrl;
  
  // Check if the current page is in our protected list
  const isProtected = PROTECTED_PAGES.some((page: string) => pathname.startsWith(page));

  if (isProtected) {
    // Check for the session cookie
    const session = req.cookies.get("next-auth.session-token") || req.cookies.get("__Secure-next-auth.session-token");

    if (!session) {
      console.log(`🔒 UNAUTHORIZED: Redirecting to /login from ${pathname}`);
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  console.log(`✅ ALLOWED: Access from ${country || 'unknown country'}`);
  return NextResponse.next();
}