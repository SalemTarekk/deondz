import { auth } from "@/features/auth/auth.config";
import { NextRequest, NextResponse } from "next/server";

const publicPaths = [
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

const adminPaths = ["/admin"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const locale = pathname.split("/")[1];
  const path = pathname.replace(`/${locale}`, "") || "/";

  if (path === "/" || publicPaths.some((p) => path.startsWith(p))) {
    return NextResponse.next();
  }

  if (path.startsWith("/_next") || path.startsWith("/api") || path.startsWith("/images")) {
    return NextResponse.next();
  }

  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  if (adminPaths.some((p) => path.startsWith(p)) && session.user.role !== "admin") {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
  runtime: "nodejs",
};
