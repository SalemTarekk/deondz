import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request) {
  try {
    const session = await requireAuth();
    const ip = req.headers.get("x-forwarded-for") ?? "subscription";
    if (!checkRateLimit(`subscription:${ip}`, 20).ok) return rateLimitResponse();

    const sub = await prisma.subscription.findUnique({ where: { userId: session.user.id } });
    return NextResponse.json(sub ?? { plan: "free", status: "active" });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
