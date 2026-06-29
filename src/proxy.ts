import createNextIntlMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/features/auth/auth.config";
import { routing } from "@/i18n/routing";

const publicPaths = [
  "/",
  "/login",
  "/register",
  "/pricing",
  "/features",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/changelog",
];

const handleI18n = createNextIntlMiddleware(routing);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const i18nResponse = await handleI18n(request);
  if (i18nResponse) return i18nResponse;

  const locale = pathname.split("/")[1];
  const path = pathname.replace(`/${locale}`, "") || "/";

  const isPublic = publicPaths.some((p) => {
    if (p === "/" && path === "/") return true;
    if (p !== "/" && path.startsWith(p)) return true;
    return false;
  });

  if (isPublic) return NextResponse.next();

  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  if (path.startsWith("/admin") && session.user.role !== "admin") {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
