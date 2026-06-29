"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";
import { Search } from "lucide-react";

type Feedback = {
  id: string;
  category: string;
  message: string;
  email: string | null;
  rating: number | null;
  status: string;
  createdAt: string;
};

export default function AdminFeedbackPage() {
  const [items, setItems] = useState<Feedback[]>([]);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (filter) params.set("status", filter);
    if (search) params.set("search", search);
    fetch(`/api/admin/feedback?${params}`).then((r) => r.json()).then((d) => setItems(d.items ?? []));
  }, [filter, search]);

  async function updateStatus(id: string, status: string) {
    await fetch("/api/admin/feedback", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  }

  const statusColors: Record<string, "warning" | "success" | "default"> = {
    new: "warning", read: "default", closed: "success",
  };

  const categoryLabels: Record<string, string> = {
    bug: "خطأ", feature: "طلب ميزة", general: "عام",
  };

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">الاقتراحات والملاحظات</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث..."
            className="flex h-10 w-full rounded-lg border border-border bg-background pr-10 pl-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </div>
        <div className="flex gap-2">
          {["", "new", "read", "closed"].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"}`}>
              {s === "" ? "الكل" : s === "new" ? "جديد" : s === "read" ? "مقروء" : "مغلق"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant={statusColors[item.status] ?? "default"}>
                    {item.status === "new" ? "جديد" : item.status === "read" ? "مقروء" : "مغلق"}
                  </Badge>
                  <span className="text-sm font-medium">{categoryLabels[item.category] ?? item.category}</span>
                  {item.rating && <span className="text-yellow-500 text-sm">{'★'.repeat(item.rating)}</span>}
                </div>
                <div className="flex gap-2">
                  {item.status === "new" && (
                    <Button size="sm" variant="secondary" onClick={() => updateStatus(item.id, "read")}>قراءة</Button>
                  )}
                  {item.status !== "closed" && (
                    <Button size="sm" variant="ghost" onClick={() => updateStatus(item.id, "closed")}>إغلاق</Button>
                  )}
                </div>
              </div>
              <p className="text-sm">{item.message}</p>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{item.email ?? "بدون بريد"}</span>
                <span>{new Date(item.createdAt).toLocaleDateString("ar-DZ")}</span>
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && <p className="text-center text-muted-foreground py-8">لا توجد نتائج</p>}
      </div>
    </div>
  );
}
