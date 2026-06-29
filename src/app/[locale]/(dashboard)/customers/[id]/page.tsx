import { requireAuth } from "@/shared/lib/auth-utils";
import { prisma } from "@/shared/lib/prisma";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import Link from "next/link";

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  const { id } = await params;
  const customer = await prisma.customer.findFirst({
    where: { id, userId: session.user.id },
    include: {
      debts: {
        include: { payments: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!customer) notFound();

  const totalDebts = customer.debts.reduce((s, d) => s + d.amount, 0);
  const totalPaid = customer.debts.reduce((s, d) => s + d.paidAmount, 0);

  const statusColors: Record<string, "warning" | "success" | "danger" | "default"> = {
    active: "warning",
    paid: "success",
    overdue: "danger",
  };

  return (
    <div className="space-y-6" dir="rtl">
      <Link href="/customers" className="text-sm text-primary hover:underline">&larr; رجوع</Link>

      <Card>
        <CardHeader>
          <h1 className="text-xl font-bold">{customer.name}</h1>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>الهاتف: {customer.phone || "—"}</p>
          <p>العنوان: {customer.address || "—"}</p>
          <p>إجمالي الديون: {totalDebts.toLocaleString()} د.ج</p>
          <p>المدفوع: {totalPaid.toLocaleString()} د.ج</p>
          <p>المتبقي: {(totalDebts - totalPaid).toLocaleString()} د.ج</p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">الديون ({customer.debts.length})</h2>
          <Link href="/debts" className="text-sm text-primary hover:underline">إضافة دين</Link>
        </div>

        {customer.debts.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">لا توجد ديون لهذا الزبون</p>
        ) : (
          <>
            <div className="hidden sm:block">
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-right p-4 font-medium text-muted-foreground">المبلغ</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">مدفوع</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">المتبقي</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">تاريخ الاستحقاق</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customer.debts.map((debt) => (
                      <tr key={debt.id} className="border-b hover:bg-muted/50">
                        <td className="p-4 font-medium">{debt.amount.toLocaleString()} د.ج</td>
                        <td className="p-4 text-muted-foreground">{debt.paidAmount.toLocaleString()} د.ج</td>
                        <td className="p-4 text-muted-foreground">{(debt.amount - debt.paidAmount).toLocaleString()} د.ج</td>
                        <td className="p-4 text-muted-foreground">
                          {debt.dueDate ? new Date(debt.dueDate).toLocaleDateString("ar-DZ") : "—"}
                        </td>
                        <td className="p-4">
                          <Badge variant={statusColors[debt.status] || "default"}>{debt.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="sm:hidden space-y-3">
              {customer.debts.map((debt) => (
                <Card key={debt.id}>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{debt.amount.toLocaleString()} د.ج</span>
                      <Badge variant={statusColors[debt.status] || "default"}>{debt.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      مدفوع: {debt.paidAmount.toLocaleString()} د.ج
                    </p>
                    {debt.dueDate && (
                      <p className="text-sm text-muted-foreground">
                        تاريخ: {new Date(debt.dueDate).toLocaleDateString("ar-DZ")}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
