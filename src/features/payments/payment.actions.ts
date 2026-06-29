"use server";

import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { revalidatePath } from "next/cache";
import { logAudit } from "@/features/audit/audit.service";

export async function createPayment(debtId: string, formData: FormData) {
  const session = await requireAuth();
  const amount = parseFloat(formData.get("amount") as string);

  await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.create({
      data: { debtId, amount, userId: session.user.id },
    });
    const debt = await tx.debt.findUniqueOrThrow({ where: { id: debtId } });
    const newPaid = debt.paidAmount + amount;
    const status: "active" | "paid" | "overdue" =
      newPaid >= debt.amount ? "paid" : "active";
    await tx.debt.update({
      where: { id: debtId },
      data: { paidAmount: newPaid, status },
    });
    logAudit({ userId: session.user.id, action: "payment", entity: "debt", entityId: debtId, details: { amount, paymentId: payment.id } });
  });
  revalidatePath("/debts");
}
