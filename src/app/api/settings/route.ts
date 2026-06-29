import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function PUT(req: Request) {
  try {
    const session = await requireAuth();
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (!checkRateLimit(`settings:${ip}`, 20).ok) return rateLimitResponse();

    const body = await req.json();
    if (body.name && (typeof body.name !== "string" || body.name.length > 100)) {
      return NextResponse.json({ error: "Invalid name" }, { status: 400 });
    }
    if (body.storeName && (typeof body.storeName !== "string" || body.storeName.length > 100)) {
      return NextResponse.json({ error: "Invalid store name" }, { status: 400 });
    }
    await prisma.user.update({
      where: { id: session.user.id },
      data: { name: body.name, storeName: body.storeName },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
