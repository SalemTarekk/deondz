"use client";

import { useState, useEffect } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Card, CardContent } from "@/shared/ui/Card";
import { Loading } from "@/shared/ui/Loading";
import { useRouter } from "@/i18n/routing";

type Props = { params: Promise<{ id: string }> };

export default function EditArticlePage({ params }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [article, setArticle] = useState<Record<string, string> | null>(null);
  const [id, setId] = useState("");

  useEffect(() => {
    params.then((p) => {
      setId(p.id);
      fetch(`/api/admin/articles/${p.id}`)
        .then((r) => r.json())
        .then(setArticle)
        .finally(() => setLoading(false));
    });
  }, [params]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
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
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "PUT",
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
    setSaving(false);
  }

  if (loading) return <Loading />;

  if (!article) return <p className="text-destructive">المقال غير موجود</p>;

  return (
    <div className="max-w-3xl space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">تعديل المقال</h1>

      {msg && <p className="text-sm text-destructive">{msg}</p>}

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="العنوان" name="title" defaultValue={article.title} required />
            <Input label="الرابط (slug)" name="slug" defaultValue={article.slug} required />
            <Input label="الكاتب" name="author" defaultValue={article.author || ""} />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">الملخص</label>
              <textarea
                name="excerpt"
                rows={3}
                defaultValue={article.excerpt || ""}
                className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">المحتوى</label>
              <textarea
                name="content"
                required
                rows={15}
                defaultValue={article.content || ""}
                className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" loading={saving}>حفظ التعديلات</Button>
              <Button variant="outline" type="button" onClick={() => router.back()}>إلغاء</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
