import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAdmin } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-contact";
    if (!checkRateLimit(`admin-contact:${ip}`, 30).ok) return rateLimitResponse();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const pageSize = 50;

    const where: Record<string, unknown> = {};
    if (status && ["new", "read", "archived"].includes(status)) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { message: { contains: search } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.contactMessage.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * pageSize, take: pageSize }),
      prisma.contactMessage.count({ where }),
    ]);
    return NextResponse.json({ items, total, page, pageSize });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-contact";
    if (!checkRateLimit(`admin-contact-patch:${ip}`, 30).ok) return rateLimitResponse();

    const body = await req.json();
    if (!body.id || typeof body.id !== "string") {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }
    if (!body.status || !["new", "read", "archived"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    await prisma.contactMessage.update({
      where: { id: body.id },
      data: { status: body.status },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
