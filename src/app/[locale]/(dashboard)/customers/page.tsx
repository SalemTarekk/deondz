import { requireAuth } from "@/shared/lib/auth-utils";
import { prisma } from "@/shared/lib/prisma";
import { CustomersClient } from "./client";

export default async function CustomersPage() {
  const session = await requireAuth();
  const customers = await prisma.customer.findMany({
    where: { userId: session.user.id },
    include: { _count: { select: { debts: true } } },
    orderBy: { createdAt: "desc" },
  });
  return <CustomersClient customers={customers} />;
}
