"use server";

import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { revalidatePath } from "next/cache";
import { logAudit } from "@/features/audit/audit.service";

export async function createDebt(formData: FormData) {
  const session = await requireAuth();
  const customerId = formData.get("customerId") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const description = formData.get("description") as string;
  const dueDateStr = formData.get("dueDate") as string;

  const debt = await prisma.debt.create({
    data: {
      customerId,
      amount,
      description,
      dueDate: dueDateStr ? new Date(dueDateStr) : null,
      userId: session.user.id,
    },
  });
  logAudit({ userId: session.user.id, action: "create", entity: "debt", entityId: debt.id, details: { amount, customerId } });
  revalidatePath("/debts");
  revalidatePath("/customers");
}

export async function deleteDebt(id: string) {
  const session = await requireAuth();
  await prisma.debt.delete({ where: { id } });
  logAudit({ userId: session.user.id, action: "delete", entity: "debt", entityId: id });
  revalidatePath("/debts");
  revalidatePath("/customers");
}
