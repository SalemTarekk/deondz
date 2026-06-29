import { prisma } from "@/shared/lib/prisma";
import { Card, CardHeader, CardContent } from "@/shared/ui/Card";

export async function DashboardCharts({ userId }: { userId: string }) {
  const debts = await prisma.debt.findMany({
    where: { userId },
    select: { amount: true, paidAmount: true, status: true, createdAt: true },
  });

  const statusCounts = {
    active: debts.filter((d) => d.status === "active").length,
    paid: debts.filter((d) => d.status === "paid").length,
    overdue: debts.filter((d) => d.status === "overdue").length,
  };

  const statusAmounts = {
    active: debts.filter((d) => d.status === "active").reduce((s, d) => s + d.amount, 0),
    paid: debts.filter((d) => d.status === "paid").reduce((s, d) => s + d.amount, 0),
    overdue: debts.filter((d) => d.status === "overdue").reduce((s, d) => s + d.amount, 0),
  };

  const totalAmount = debts.reduce((s, d) => s + d.amount, 0);

  if (debts.length === 0) {
    return (
      <Card>
        <CardHeader><h2 className="font-semibold">التحليلات</h2></CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">لا توجد بيانات كافية لعرض التحليلات</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Card>
        <CardHeader><h2 className="font-semibold">توزيع الديون حسب الحالة</h2></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(statusCounts).map(([status, count]) => {
              const pct = totalAmount > 0 ? Math.round((statusAmounts[status as keyof typeof statusAmounts] / totalAmount) * 100) : 0;
              const barColors: Record<string, string> = {
                active: "bg-amber-500",
                paid: "bg-emerald-500",
                overdue: "bg-red-500",
              };
              const labels: Record<string, string> = {
                active: "نشط",
                paid: "مدفوع",
                overdue: "متأخر",
              };
              return (
                <div key={status} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{labels[status]}</span>
                    <span className="text-muted-foreground">{count} دين ({(statusAmounts[status as keyof typeof statusAmounts]).toLocaleString()} د.ج)</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${barColors[status]}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h2 className="font-semibold">ملخص الديون</h2></CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">إجمالي الديون</span>
              <span className="font-bold text-lg">{totalAmount.toLocaleString()} د.ج</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">المدفوع</span>
              <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400">{debts.reduce((s, d) => s + d.paidAmount, 0).toLocaleString()} د.ج</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">المتبقي</span>
              <span className="font-bold text-lg text-amber-600 dark:text-amber-400">{(totalAmount - debts.reduce((s, d) => s + d.paidAmount, 0)).toLocaleString()} د.ج</span>
            </div>
            <div className="h-3 w-full rounded-full bg-muted overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${totalAmount > 0 ? Math.round((debts.reduce((s, d) => s + d.paidAmount, 0) / totalAmount) * 100) : 0}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {totalAmount > 0 ? Math.round((debts.reduce((s, d) => s + d.paidAmount, 0) / totalAmount) * 100) : 0}% من إجمالي الديون تم تسديده
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
