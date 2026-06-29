import { prisma } from "@/shared/lib/prisma";

export async function trackEvent(event: string, userId?: string, metadata?: object) {
  try {
    const record = await prisma.analyticsEvent.create({
      data: {
        event,
        userId: userId ?? null,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });
    return { data: record, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getAnalyticsDashboard() {
  try {
    const [
      totalUsers,
      totalStores,
      activeToday,
      totalCustomers,
      totalDebts,
      totalPayments,
      recentEvents,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: "owner" } }),
      prisma.session.count({
        where: {
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      }),
      prisma.customer.count(),
      prisma.debt.count(),
      prisma.payment.count(),
      prisma.analyticsEvent.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
    ]);

    return {
      data: {
        totalUsers,
        totalStores,
        activeToday,
        totalCustomers,
        totalDebts,
        totalPayments,
        recentEvents,
      },
      error: null,
    };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
