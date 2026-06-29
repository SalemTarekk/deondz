"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Card, CardContent } from "@/shared/ui/Card";
import { useRouter } from "@/i18n/routing";

export default function CreateArticlePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const form = e.currentTarget;
    const data = {
      title: (form.elements.namedItem("title") as HTMLInputElement).value,
      slug: (form.elements.namedItem("slug") as HTMLInputElement).value,
      excerpt: (form.elements.namedItem("excerpt") as HTMLInputElement).value,
      content: (form.elements.namedItem("content") as HTMLTextAreaElement).value,
      author: (form.elements.namedItem("author") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        router.push("/admin/blog");
      } else {
        setMsg("حدث خطأ");
      }
    } catch {
      setMsg("حدث خطأ");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-3xl space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">مقال جديد</h1>

      {msg && <p className="text-sm text-destructive">{msg}</p>}

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="العنوان" name="title" required placeholder="عنوان المقال" />
            <Input label="الرابط (slug)" name="slug" required placeholder="article-slug" />
            <Input label="الكاتب" name="author" placeholder="اسم الكاتب" />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">الملخص</label>
              <textarea
                name="excerpt"
                rows={3}
                placeholder="ملخص المقال..."
                className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">المحتوى</label>
              <textarea
                name="content"
                required
                rows={15}
                placeholder="محتوى المقال..."
                className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" loading={loading}>نشر المقال</Button>
              <Button variant="outline" type="button" onClick={() => router.back()}>إلغاء</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
