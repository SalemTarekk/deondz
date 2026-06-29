import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAdmin } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-articles";
    if (!checkRateLimit(`admin-articles:${ip}`, 30).ok) return rateLimitResponse();

    const articles = await prisma.article.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, title: true, slug: true, status: true, createdAt: true },
    });
    return NextResponse.json(articles);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-articles";
    if (!checkRateLimit(`admin-articles-post:${ip}`, 10).ok) return rateLimitResponse();

    const body = await req.json();
    if (!body.title || typeof body.title !== "string" || body.title.length > 200) {
      return NextResponse.json({ error: "Invalid title" }, { status: 400 });
    }
    if (!body.slug || typeof body.slug !== "string" || !/^[a-z0-9-]+$/.test(body.slug)) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }
    if (!body.content || typeof body.content !== "string") {
      return NextResponse.json({ error: "Invalid content" }, { status: 400 });
    }
    const article = await prisma.article.create({
      data: {
        title: body.title.trim(),
        slug: body.slug.trim(),
        excerpt: body.excerpt?.trim() ?? null,
        content: body.content,
        author: body.author?.trim() ?? null,
        status: "published",
        userId: session.user.id,
      },
    });
    return NextResponse.json(article);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
