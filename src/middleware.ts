import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { appConfig } from "./configs/app.config";
import { AUTH_MARKER_COOKIE } from "./constants/app.constant";

const intlMiddleware = createMiddleware(routing);

// Public paths: accessible without a token. Already-authenticated users
// visiting these paths are redirected back to home.
// localePrefix is "never", so paths have no locale prefix.
const PUBLIC_PATHS: readonly string[] = [appConfig.routes.login];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasAuthMarker = request.cookies.has(AUTH_MARKER_COOKIE);
  const publicPath = isPublicPath(pathname);

  // Already authenticated visiting /login → send back to home.
  if (hasAuthMarker && publicPath) {
    return NextResponse.redirect(new URL(appConfig.routes.home, request.url));
  }

  // Unauthenticated visiting a protected route → send to /login.
  // Coarse check only — cookie presence, not validity.
  // Token expiry is handled by the axios interceptor (401 → refresh → retry).
  if (!hasAuthMarker && !publicPath) {
    return NextResponse.redirect(new URL(appConfig.routes.login, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
