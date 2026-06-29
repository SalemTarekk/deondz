import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(`feedback:${ip}`, 5).ok) return rateLimitResponse();

  try {
    const body = await req.json();
    await prisma.feedback.create({
      data: {
        category: body.category ?? "general",
        message: body.message,
        email: body.email ?? null,
        rating: body.rating ? parseInt(body.rating) : null,
        page: body.page ?? null,
      },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
