import { NextRequest, NextResponse } from "next/server";

const BLOCKED = new Set(["TR"]);

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_next/data|favicon.ico|api|blocked|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)",
  ],
};

export function middleware(req: NextRequest) {
  // Try multiple possible country headers (different services use different headers)
  const country = 
    req.headers.get("x-country-code")?.toUpperCase() || 
    req.headers.get("CF-IPCountry")?.toUpperCase() || 
    req.headers.get("x-vercel-ip-country")?.toUpperCase() || 
    req.headers.get("x-geoip-country")?.toUpperCase() || 
    req.headers.get("CloudFront-Viewer-Country")?.toUpperCase() || 
    "";

  // Debug logging - check your server terminal
  console.log('=== COUNTRY BLOCKING DEBUG ===');
  console.log('Detected country code:', country || 'NOT DETECTED');
  console.log('Request URL:', req.url);
  console.log('User IP:', req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown');
  
  // Log all headers for debugging
  const headersObj: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headersObj[key] = value;
  });
  console.log('All headers:', headersObj);
  console.log('=============================');

  // Check if country is blocked
  if (BLOCKED.has(country)) {
    console.log(`🚫 BLOCKED: Access from ${country} (Turkey) redirected to /blocked`);
    return NextResponse.redirect(new URL("/blocked", req.url));
  }

  console.log(`✅ ALLOWED: Access from ${country || 'unknown country'}`);
  return NextResponse.next();
}