"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

type AuditLog = {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  details: string | null;
  ip: string | null;
  createdAt: string;
  user: { name: string | null; email: string | null };
};

export default function AuditLogPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`/api/admin/audit?page=${page}`)
      .then((r) => r.json())
      .then((d) => {
        setLogs(d.logs ?? []);
        setTotalPages(d.totalPages ?? 1);
      });
  }, [page]);

  const actionLabels: Record<string, string> = {
    create: "إنشاء", update: "تعديل", delete: "حذف", payment: "دفعة",
  };
  const entityLabels: Record<string, string> = {
    customer: "زبون", debt: "دين",
  };

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">سجل التدقيق</h1>

      <div className="space-y-2">
        {logs.map((log) => (
          <Card key={log.id}>
            <CardContent className="flex items-center justify-between py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  {actionLabels[log.action] ?? log.action} {entityLabels[log.entity] ?? log.entity}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {log.user.name ?? log.user.email ?? "مستخدم"} {log.details && `- ${log.details}`}
                </p>
              </div>
              <div className="text-left text-xs text-muted-foreground shrink-0">
                <p>{new Date(log.createdAt).toLocaleDateString("ar-DZ")}</p>
                <p>{new Date(log.createdAt).toLocaleTimeString("ar-DZ")}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        {logs.length === 0 && <p className="text-center text-muted-foreground py-8">لا توجد سجلات</p>}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>السابق</Button>
          <span className="text-sm text-muted-foreground">صفحة {page} من {totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>التالي</Button>
        </div>
      )}
    </div>
  );
}
