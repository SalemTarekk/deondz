import { requireAuth } from "@/shared/lib/auth-utils";
import { prisma } from "@/shared/lib/prisma";
import { DebtsClient } from "./client";

export default async function DebtsPage() {
  const session = await requireAuth();
  const debts = await prisma.debt.findMany({
    where: { userId: session.user.id },
    include: {
      customer: { select: { id: true, name: true } },
      payments: true,
    },
    orderBy: { createdAt: "desc" },
  });
  const customers = await prisma.customer.findMany({
    where: { userId: session.user.id },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
  return <DebtsClient debts={debts} customers={customers} />;
}
