"use client";

import { useState, useEffect } from "react";
import { Button } from "@/shared/ui/Button";
import { Card, CardContent } from "@/shared/ui/Card";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "@/i18n/routing";

type Article = {
  id: string;
  title: string;
  slug: string;
  status: string;
  createdAt: string;
};

export default function AdminBlogPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/articles")
      .then((r) => r.json())
      .then(setArticles)
      .finally(() => setLoading(false));
  }, []);

  async function togglePublish(id: string, current: string) {
    const next = current === "published" ? "draft" : "published";
    await fetch(`/api/admin/articles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, status: next } : a)));
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد؟")) return;
    await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    setArticles((prev) => prev.filter((a) => a.id !== id));
  }

  if (loading) return <p className="text-muted-foreground">جاري التحميل...</p>;

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">إدارة المقالات</h1>
        <Button onClick={() => router.push("/admin/blog/create")}>
          <Plus className="h-4 w-4" /> مقال جديد
        </Button>
      </div>

      {articles.length === 0 ? (
        <p className="text-muted-foreground text-center py-12">لا توجد مقالات</p>
      ) : (
        <div className="space-y-3">
          {articles.map((a) => (
            <Card key={a.id}>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-sm text-muted-foreground">{a.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={a.status === "published" ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => togglePublish(a.id, a.status)}
                  >
                    {a.status === "published" ? "منشور" : "مسودة"}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => router.push(`/admin/blog/${a.id}/edit`)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(a.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
