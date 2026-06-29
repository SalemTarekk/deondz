"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";
import { Search, Mail } from "lucide-react";

type Contact = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: string;
  createdAt: string;
};

export default function AdminContactPage() {
  const [items, setItems] = useState<Contact[]>([]);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Contact | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filter) params.set("status", filter);
    if (search) params.set("search", search);
    fetch(`/api/admin/contact?${params}`).then((r) => r.json()).then((d) => setItems(d.items ?? []));
  }, [filter, search]);

  async function updateStatus(id: string, status: string) {
    await fetch("/api/admin/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    if (selected?.id === id) setSelected({ ...selected, status });
  }

  const statusColors: Record<string, "warning" | "info" | "default"> = {
    new: "warning", read: "info", archived: "default",
  };

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">رسائل الاتصال</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث..."
            className="flex h-10 w-full rounded-lg border border-border bg-background pr-10 pl-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </div>
        <div className="flex gap-2">
          {["", "new", "read", "archived"].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"}`}>
              {s === "" ? "الكل" : s === "new" ? "جديد" : s === "read" ? "مقروء" : "مؤرشف"}
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <Card>
          <CardContent className="space-y-4">
            <button onClick={() => setSelected(null)} className="text-sm text-primary hover:underline">&larr; رجوع</button>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">{selected.name}</h2>
                <p className="text-sm text-muted-foreground">{selected.email}</p>
              </div>
              <Badge variant={statusColors[selected.status] ?? "default"}>
                {selected.status === "new" ? "جديد" : selected.status === "read" ? "مقروء" : "مؤرشف"}
              </Badge>
            </div>
            {selected.subject && <p className="font-medium">{selected.subject}</p>}
            <p className="text-sm whitespace-pre-wrap">{selected.message}</p>
            <p className="text-xs text-muted-foreground">{new Date(selected.createdAt).toLocaleDateString("ar-DZ")}</p>
            <div className="flex gap-2">
              {selected.status === "new" && (
                <Button size="sm" onClick={() => updateStatus(selected.id, "read")}>تعليم كمقروء</Button>
              )}
              {selected.status !== "archived" && (
                <Button size="sm" variant="secondary" onClick={() => updateStatus(selected.id, "archived")}>أرشفة</Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <button key={item.id} onClick={() => { setSelected(item); if (item.status === "new") updateStatus(item.id, "read"); }} className="w-full text-right">
              <Card className="hover:border-primary/50 transition-colors">
                <CardContent className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.status === "new" && <Mail className="h-4 w-4 text-primary" />}
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <Badge variant={statusColors[item.status] ?? "default"}>
                      {item.status === "new" ? "جديد" : item.status === "read" ? "مقروء" : "مؤرشف"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{item.subject ?? item.message}</p>
                  <p className="text-xs text-muted-foreground">{new Date(item.createdAt).toLocaleDateString("ar-DZ")}</p>
                </CardContent>
              </Card>
            </button>
          ))}
          {items.length === 0 && <p className="text-center text-muted-foreground py-8">لا توجد رسائل</p>}
        </div>
      )}
    </div>
  );
}
