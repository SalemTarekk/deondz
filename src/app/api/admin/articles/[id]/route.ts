import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAdmin } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-article";
    if (!checkRateLimit(`admin-article-get:${ip}`, 30).ok) return rateLimitResponse();

    const { id } = await params;
    const article = await prisma.article.findUnique({ where: { id } });
    if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(article);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-article";
    if (!checkRateLimit(`admin-article-put:${ip}`, 10).ok) return rateLimitResponse();

    const { id } = await params;
    const body = await req.json();
    const allowed = ["title", "slug", "excerpt", "content", "author", "status", "seoTitle", "seoDescription", "featuredImage"];
    const filtered: Record<string, unknown> = {};
    for (const key of allowed) {
      if (body[key] !== undefined) filtered[key] = typeof body[key] === "string" ? body[key].trim() : body[key];
    }
    const article = await prisma.article.update({ where: { id }, data: filtered });
    return NextResponse.json(article);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-article";
    if (!checkRateLimit(`admin-article-delete:${ip}`, 10).ok) return rateLimitResponse();

    const { id } = await params;
    await prisma.article.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
