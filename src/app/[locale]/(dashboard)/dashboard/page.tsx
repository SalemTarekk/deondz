import { requireAuth } from "@/shared/lib/auth-utils";
import { getDashboardStats, getMonthlyStats, getRecentActivity } from "@/features/dashboard/dashboard.service";
import { Card, CardContent, CardHeader } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { Users, CreditCard, Wallet, TrendingUp } from "lucide-react";
import { DashboardCharts } from "./charts";

export default async function DashboardPage() {
  const session = await requireAuth();
  const userId = session.user.id;

  const [{ data: stats }, { data: monthly }, { data: recent }] = await Promise.all([
    getDashboardStats(userId),
    getMonthlyStats(userId, new Date().getFullYear()),
    getRecentActivity(userId, 10),
  ]);

  const statCards = [
    { label: "إجمالي الزبائن", value: stats?.totalCustomers ?? 0, icon: Users, color: "text-blue-600" },
    { label: "إجمالي الديون", value: `${(stats?.totalDebts ?? 0).toLocaleString()} د.ج`, icon: CreditCard, color: "text-orange-600" },
    { label: "المبلغ المتبقي", value: `${(stats?.outstandingBalance ?? 0).toLocaleString()} د.ج`, icon: Wallet, color: "text-red-600" },
    { label: "المدفوعات المحصلة", value: `${(stats?.collectedPayments ?? 0).toLocaleString()} د.ج`, icon: TrendingUp, color: "text-green-600" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">لوحة التحكم</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className={`p-3 rounded-full bg-muted ${card.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="text-xl font-bold">{card.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-semibold">إحصائيات شهرية</h2>
          </CardHeader>
          <CardContent>
            <DashboardCharts data={monthly ?? []} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold">آخر النشاطات</h2>
          </CardHeader>
          <CardContent>
            {recent && recent.length > 0 ? (
              <ul className="space-y-3">
                {recent.map((activity, i) => (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span>{activity.description}</span>
                    <Badge variant={activity.type === "payment" ? "success" : activity.type === "debt" ? "warning" : "default"}>
                      {activity.type}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">لا توجد نشاطات حديثة</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
