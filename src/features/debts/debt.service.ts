import { prisma } from "@/shared/lib/prisma";
import { z } from "zod/v4";

export const createDebtSchema = z.object({
  customerId: z.string().min(1),
  amount: z.number().positive(),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  status: z.enum(["active", "paid", "overdue"]).default("active"),
  notes: z.string().optional(),
});

export const updateDebtSchema = z.object({
  amount: z.number().positive().optional(),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  status: z.enum(["active", "paid", "overdue"]).optional(),
  notes: z.string().optional(),
});

export type CreateDebtInput = z.infer<typeof createDebtSchema>;
export type UpdateDebtInput = z.infer<typeof updateDebtSchema>;

export async function getDebts(userId: string, status?: string) {
  try {
    const where: Record<string, unknown> = { userId };
    if (status) {
      where.status = status;
    }
    const debts = await prisma.debt.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return { data: debts, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getDebt(id: string) {
  try {
    const debt = await prisma.debt.findUnique({
      where: { id },
      include: {
        customer: { select: { id: true, name: true, phone: true } },
        payments: { orderBy: { createdAt: "desc" } },
      },
    });
    if (!debt) {
      return { data: null, error: "Debt not found" };
    }
    return { data: debt, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function createDebt(data: CreateDebtInput, userId: string) {
  try {
    const validated = createDebtSchema.parse(data);
    const debt = await prisma.debt.create({
      data: {
        customerId: validated.customerId,
        amount: validated.amount,
        description: validated.description,
        dueDate: validated.dueDate ? new Date(validated.dueDate) : undefined,
        status: validated.status,
        notes: validated.notes,
        userId,
      },
    });
    return { data: debt, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function updateDebt(id: string, data: UpdateDebtInput) {
  try {
    const validated = updateDebtSchema.parse(data);
    const updateData: Record<string, unknown> = { ...validated };
    if (validated.dueDate) {
      updateData.dueDate = new Date(validated.dueDate);
    }
    const debt = await prisma.debt.update({
      where: { id },
      data: updateData,
    });
    return { data: debt, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function deleteDebt(id: string) {
  try {
    await prisma.debt.delete({ where: { id } });
    return { data: true, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getDebtsByCustomer(customerId: string) {
  try {
    const debts = await prisma.debt.findMany({
      where: { customerId },
      include: {
        payments: { orderBy: { createdAt: "desc" } },
      },
      orderBy: { createdAt: "desc" },
    });
    return { data: debts, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
