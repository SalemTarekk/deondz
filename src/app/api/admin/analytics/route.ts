import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAdmin } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const ip = req.headers.get("x-forwarded-for") ?? "admin-analytics";
    if (!checkRateLimit(`admin-analytics:${ip}`, 20).ok) return rateLimitResponse();

    const [
      totalUsers,
      totalStores,
      totalCustomers,
      totalDebts,
      debtAgg,
      totalPayments,
      totalFeedback,
      totalContact,
      totalArticles,
      recentEvents,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: "owner" } }),
      prisma.customer.count(),
      prisma.debt.count(),
      prisma.debt.aggregate({ _sum: { amount: true, paidAmount: true } }),
      prisma.payment.count(),
      prisma.feedback.count(),
      prisma.contactMessage.count(),
      prisma.article.count({ where: { status: "published" } }),
      prisma.analyticsEvent.groupBy({
        by: ["event"],
        _count: true,
        orderBy: { _count: { event: "desc" } },
        take: 10,
      }),
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [dailyActivity, monthlyStats] = await Promise.all([
      prisma.analyticsEvent.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        orderBy: { createdAt: "asc" },
        select: { createdAt: true },
      }),
      prisma.analyticsEvent.count({
        where: { createdAt: { gte: thirtyDaysAgo } },
      }),
    ]);

    return NextResponse.json({
      totalUsers,
      totalStores,
      totalCustomers,
      totalDebts,
      totalAmount: debtAgg._sum.amount ?? 0,
      totalPaid: debtAgg._sum.paidAmount ?? 0,
      outstandingBalance: (debtAgg._sum.amount ?? 0) - (debtAgg._sum.paidAmount ?? 0),
      totalPayments,
      totalFeedback,
      totalContact,
      totalArticles,
      topEvents: recentEvents.map((e) => ({ event: e.event, count: e._count })),
      dailyActivity,
      monthlyStats,
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
