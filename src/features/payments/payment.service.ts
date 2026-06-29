import { prisma } from "@/shared/lib/prisma";
import { z } from "zod/v4";

export const createPaymentSchema = z.object({
  debtId: z.string().min(1),
  amount: z.number().positive(),
  method: z.enum(["cash", "card", "transfer", "other"]).default("cash"),
  note: z.string().optional(),
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;

export async function createPayment(data: CreatePaymentInput, userId: string) {
  try {
    const validated = createPaymentSchema.parse(data);

    const debt = await prisma.debt.findUnique({
      where: { id: validated.debtId },
    });
    if (!debt) {
      return { data: null, error: "Debt not found" };
    }
    if (debt.userId !== userId) {
      return { data: null, error: "Unauthorized" };
    }

    const payment = await prisma.payment.create({
      data: {
        debtId: validated.debtId,
        amount: validated.amount,
        method: validated.method,
        note: validated.note,
        userId,
      },
    });

    const newPaidAmount = debt.paidAmount + validated.amount;
    const isFullyPaid = newPaidAmount >= debt.amount;

    await prisma.debt.update({
      where: { id: validated.debtId },
      data: {
        paidAmount: newPaidAmount,
        status: isFullyPaid ? "paid" : debt.status,
      },
    });

    return { data: payment, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getPayments(debtId: string) {
  try {
    const payments = await prisma.payment.findMany({
      where: { debtId },
      orderBy: { createdAt: "desc" },
    });
    return { data: payments, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
