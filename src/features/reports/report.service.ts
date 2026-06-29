import { prisma } from "@/shared/lib/prisma";

export async function getDebtsReport(userId: string, from?: Date, to?: Date) {
  try {
    const where: Record<string, unknown> = { userId };
    if (from || to) {
      const createdAt: Record<string, Date> = {};
      if (from) createdAt.gte = from;
      if (to) createdAt.lte = to;
      where.createdAt = createdAt;
    }
    const debts = await prisma.debt.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true, phone: true } },
        payments: {
          select: { amount: true, method: true, createdAt: true },
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return { data: debts, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
