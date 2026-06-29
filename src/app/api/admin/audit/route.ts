import { NextResponse } from "next/server";
import { requireAdmin } from "@/shared/lib/auth-utils";
import { getAuditLogs } from "@/features/audit/audit.service";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-audit";
    if (!checkRateLimit(`admin-audit:${ip}`, 30).ok) return rateLimitResponse();

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const result = await getAuditLogs(page);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
