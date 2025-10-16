
import { NextRequest, NextResponse } from 'next/server';

const BLOCKED = new Set(['TR']); 
const isProd = process.env.NODE_ENV === 'production';

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|_next/data|favicon.ico|api|blocked|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)',
  ],
};

export function middleware(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  // Dev overrides (disabled in prod)
  const forced = isProd
    ? ''
    : (searchParams.get('__country') ||
       req.cookies.get('debug-country')?.value ||
       process.env.MW_DEBUG_COUNTRY ||
       '').toUpperCase();

  // Vercel provides this header on edge
  const headerCountry = (req.headers.get('x-vercel-ip-country') || '').toUpperCase();

  // Optional fallback to req.geo without TS error
  const geoCountry = (((req as unknown) as { geo?: { country?: string } }).geo?.country || '').toUpperCase();

  const country = forced || headerCountry || geoCountry;

  if (country && BLOCKED.has(country)) {
    return NextResponse.redirect(new URL('/blocked', req.url));
  }
  return NextResponse.next();
}
