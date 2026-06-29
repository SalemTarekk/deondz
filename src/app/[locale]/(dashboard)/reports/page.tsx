import { requireAuth } from "@/shared/lib/auth-utils";
import { prisma } from "@/shared/lib/prisma";
import { Card, CardHeader, CardContent } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { Download } from "lucide-react";
import Link from "next/link";

export default async function ReportsPage() {
  const session = await requireAuth();

  const totalDebts = await prisma.debt.aggregate({
    where: { userId: session.user.id },
    _sum: { amount: true, paidAmount: true },
    _count: true,
  });

  const debtsByStatus = await prisma.debt.groupBy({
    by: ["status"],
    where: { userId: session.user.id },
    _count: true,
    _sum: { amount: true },
  });

  const topCustomers = await prisma.customer.findMany({
    where: { userId: session.user.id, debts: { some: {} } },
    include: {
      _count: { select: { debts: true } },
      debts: { select: { amount: true, paidAmount: true } },
    },
    orderBy: { debts: { _count: "desc" } },
    take: 5,
  });

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">التقارير</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold">{totalDebts._count}</p>
            <p className="text-sm text-muted-foreground">إجمالي الديون</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold">{((totalDebts._sum.amount || 0) - (totalDebts._sum.paidAmount || 0)).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">المتبقي (د.ج)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold">{(totalDebts._sum.paidAmount || 0).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">المدفوع (د.ج)</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="font-semibold">حسب الحالة</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {debtsByStatus.map((d) => (
                <div key={d.status} className="flex items-center justify-between">
                  <span className="text-sm">{d.status === "active" ? "نشط" : d.status === "paid" ? "مدفوع" : "متأخر"}</span>
                  <span className="font-medium">{d._count} دين - {(d._sum.amount || 0).toLocaleString()} د.ج</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold">أكثر الزبائن ديوناً</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topCustomers.map((c) => {
                const total = c.debts.reduce((s, d) => s + d.amount, 0);
                return (
                  <div key={c.id} className="flex items-center justify-between">
                    <span className="text-sm">{c.name}</span>
                    <span className="font-medium">{total.toLocaleString()} د.ج</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <Link href="/api/reports/pdf">
          <Button variant="outline"><Download className="h-4 w-4" /> تحميل PDF</Button>
        </Link>
        <Link href="/api/reports/excel">
          <Button variant="outline"><Download className="h-4 w-4" /> تحميل Excel</Button>
        </Link>
      </div>
    </div>
  );
}
