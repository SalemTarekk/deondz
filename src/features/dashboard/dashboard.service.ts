import { prisma } from "@/shared/lib/prisma";

export async function getDashboardStats(userId: string) {
  try {
    const [customers, debts, payments] = await Promise.all([
      prisma.customer.count({ where: { userId } }),
      prisma.debt.findMany({
        where: { userId },
        select: { amount: true, paidAmount: true, status: true },
      }),
      prisma.payment.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
    ]);

    const totalDebts = debts.length;
    const outstandingBalance = debts.reduce(
      (sum, d) => sum + (d.amount - d.paidAmount),
      0
    );
    const collectedPayments = payments._sum.amount ?? 0;

    return {
      data: {
        totalCustomers: customers,
        totalDebts,
        outstandingBalance,
        collectedPayments,
      },
      error: null,
    };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getMonthlyStats(userId: string, year: number) {
  try {
    const payments = await prisma.payment.findMany({
      where: {
        userId,
        createdAt: {
          gte: new Date(year, 0, 1),
          lt: new Date(year + 1, 0, 1),
        },
      },
      select: { amount: true, createdAt: true },
    });

    const debts = await prisma.debt.findMany({
      where: {
        userId,
        createdAt: {
          gte: new Date(year, 0, 1),
          lt: new Date(year + 1, 0, 1),
        },
      },
      select: { amount: true, createdAt: true },
    });

    const months = Array.from({ length: 12 }, (_, i) => {
      const monthPayments = payments
        .filter((p) => p.createdAt.getMonth() === i)
        .reduce((sum, p) => sum + p.amount, 0);
      const monthDebts = debts
        .filter((d) => d.createdAt.getMonth() === i)
        .reduce((sum, d) => sum + d.amount, 0);
      return {
        month: i + 1,
        payments: monthPayments,
        debts: monthDebts,
      };
    });

    return { data: months, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getRecentActivity(userId: string, limit: number) {
  try {
    const [recentCustomers, recentDebts, recentPayments] = await Promise.all([
      prisma.customer.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        select: {
          id: true,
          name: true,
          createdAt: true,
        },
      }),
      prisma.debt.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        select: {
          id: true,
          amount: true,
          status: true,
          createdAt: true,
          customer: { select: { name: true } },
        },
      }),
      prisma.payment.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        select: {
          id: true,
          amount: true,
          method: true,
          createdAt: true,
          debt: {
            select: {
              customer: { select: { name: true } },
            },
          },
        },
      }),
    ]);

    const activity = [
      ...recentCustomers.map((c) => ({
        type: "customer" as const,
        id: c.id,
        description: `New customer: ${c.name}`,
        createdAt: c.createdAt,
      })),
      ...recentDebts.map((d) => ({
        type: "debt" as const,
        id: d.id,
        description: `Debt of ${d.amount} added for ${d.customer.name}`,
        createdAt: d.createdAt,
      })),
      ...recentPayments.map((p) => ({
        type: "payment" as const,
        id: p.id,
        description: `Payment of ${p.amount} received from ${p.debt.customer.name}`,
        createdAt: p.createdAt,
      })),
    ]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);

    return { data: activity, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
