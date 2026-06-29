"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/shared/ui/Card";
import { Users, Store, UserCheck, CreditCard, DollarSign, TrendingUp, MessageSquare, Lightbulb, FileText, Activity } from "lucide-react";

type Analytics = {
  totalUsers: number;
  totalStores: number;
  totalCustomers: number;
  totalDebts: number;
  totalAmount: number;
  totalPaid: number;
  outstandingBalance: number;
  totalPayments: number;
  totalFeedback: number;
  totalContact: number;
  totalArticles: number;
  topEvents: { event: string; count: number }[];
  monthlyStats: number;
};

export default function AnalyticsPage() {
  const [data, setData] = useState<Analytics | null>(null);

  useEffect(() => {
    fetch("/api/admin/analytics").then((r) => r.json()).then(setData);
  }, []);

  if (!data) return <p className="text-muted-foreground">جاري التحميل...</p>;

  const cards = [
    { label: "المستخدمين", value: data.totalUsers, icon: Users, color: "text-blue-500" },
    { label: "المحلات", value: data.totalStores, icon: Store, color: "text-emerald-500" },
    { label: "الزبائن", value: data.totalCustomers, icon: UserCheck, color: "text-purple-500" },
    { label: "إجمالي الديون", value: data.totalAmount.toLocaleString() + " د.ج", icon: CreditCard, color: "text-amber-500" },
    { label: "المدفوع", value: data.totalPaid.toLocaleString() + " د.ج", icon: DollarSign, color: "text-emerald-500" },
    { label: "المتبقي", value: data.outstandingBalance.toLocaleString() + " د.ج", icon: TrendingUp, color: "text-red-500" },
    { label: "المدفوعات", value: data.totalPayments, icon: Activity, color: "text-cyan-500" },
    { label: "الاقتراحات", value: data.totalFeedback, icon: Lightbulb, color: "text-yellow-500" },
    { label: "جهات الاتصال", value: data.totalContact, icon: MessageSquare, color: "text-orange-500" },
    { label: "المقالات", value: data.totalArticles, icon: FileText, color: "text-indigo-500" },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">التحليلات</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label}>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="rounded-lg bg-muted p-2">
                  <Icon className={`h-5 w-5 ${c.color}`} />
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold truncate">{c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader><h2 className="font-semibold">النشاط الشهري</h2></CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{data.monthlyStats}</p>
            <p className="text-sm text-muted-foreground">حدث في آخر 30 يوماً</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold">الأحداث الأكثر استخداماً</h2></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.topEvents.map((e) => (
                <div key={e.event} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{e.event}</span>
                  <span className="font-medium">{e.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
