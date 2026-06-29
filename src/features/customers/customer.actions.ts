"use server";

import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { revalidatePath } from "next/cache";
import { logAudit } from "@/features/audit/audit.service";

export async function createCustomer(formData: FormData) {
  const session = await requireAuth();
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;

  const customer = await prisma.customer.create({
    data: { name, phone, address, userId: session.user.id },
  });
  logAudit({ userId: session.user.id, action: "create", entity: "customer", entityId: customer.id, details: { name } });
  revalidatePath("/customers");
}

export async function updateCustomer(id: string, formData: FormData) {
  const session = await requireAuth();
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;

  await prisma.customer.update({
    where: { id },
    data: { name, phone, address },
  });
  logAudit({ userId: session.user.id, action: "update", entity: "customer", entityId: id, details: { name } });
  revalidatePath("/customers");
}

export async function deleteCustomer(id: string) {
  const session = await requireAuth();
  await prisma.customer.delete({ where: { id } });
  logAudit({ userId: session.user.id, action: "delete", entity: "customer", entityId: id });
  revalidatePath("/customers");
}
