import { prisma } from "@/shared/lib/prisma";
import { z } from "zod/v4";

export const createCustomerSchema = z.object({
  name: z.string().min(1),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const updateCustomerSchema = z.object({
  name: z.string().min(1).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>;

export async function getCustomers(userId: string, search?: string) {
  try {
    const where: Record<string, unknown> = { userId };
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { phone: { contains: search } },
      ];
    }
    const customers = await prisma.customer.findMany({
      where,
      include: {
        _count: { select: { debts: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return { data: customers, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function getCustomer(id: string) {
  try {
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        debts: {
          orderBy: { createdAt: "desc" },
        },
        _count: { select: { debts: true } },
      },
    });
    if (!customer) {
      return { data: null, error: "Customer not found" };
    }
    const totalDebts = customer.debts.reduce((sum, d) => sum + d.amount, 0);
    const totalPaid = customer.debts.reduce((sum, d) => sum + d.paidAmount, 0);
    return {
      data: {
        ...customer,
        totalDebts,
        totalPaid,
        outstandingBalance: totalDebts - totalPaid,
      },
      error: null,
    };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function createCustomer(data: CreateCustomerInput, userId: string) {
  try {
    const validated = createCustomerSchema.parse(data);
    const customer = await prisma.customer.create({
      data: { ...validated, userId },
    });
    return { data: customer, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function updateCustomer(id: string, data: UpdateCustomerInput) {
  try {
    const validated = updateCustomerSchema.parse(data);
    const customer = await prisma.customer.update({
      where: { id },
      data: validated,
    });
    return { data: customer, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function deleteCustomer(id: string) {
  try {
    await prisma.customer.delete({ where: { id } });
    return { data: true, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
