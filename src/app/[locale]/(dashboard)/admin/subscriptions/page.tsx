"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";

type Subscription = {
  id: string;
  plan: string;
  status: string;
  createdAt: string;
  currentPeriodEnd: string | null;
  user: { name: string | null; email: string | null };
};

export default function AdminSubscriptionsPage() {
  const [subs, setSubs] = useState<Subscription[]>([]);

  useEffect(() => {
    fetch("/api/admin/subscriptions").then((r) => r.json()).then(setSubs);
  }, []);

  const planColors: Record<string, "default" | "success" | "info"> = {
    free: "default", pro: "success", enterprise: "info",
  };
  const statusColors: Record<string, "success" | "warning" | "danger" | "default"> = {
    active: "success", trialing: "warning", expired: "danger", canceled: "default",
  };

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">الاشتراكات</h1>

      <div className="space-y-3">
        {subs.map((s) => (
          <Card key={s.id}>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="font-medium">{s.user.name ?? s.user.email ?? "مستخدم"}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={planColors[s.plan] ?? "default"}>{s.plan}</Badge>
                  <Badge variant={statusColors[s.status] ?? "default"}>{s.status}</Badge>
                </div>
              </div>
              <div className="text-left text-xs text-muted-foreground">
                <p>منذ: {new Date(s.createdAt).toLocaleDateString("ar-DZ")}</p>
                {s.currentPeriodEnd && <p>ينتهي: {new Date(s.currentPeriodEnd).toLocaleDateString("ar-DZ")}</p>}
              </div>
            </CardContent>
          </Card>
        ))}
        {subs.length === 0 && <p className="text-center text-muted-foreground py-8">لا توجد اشتراكات</p>}
      </div>
    </div>
  );
}
