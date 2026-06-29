"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch {}
    setLoading(false);
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center max-w-md px-4">
          <h1 className="text-2xl font-bold mb-2">شكراً لملاحظاتك!</h1>
          <p className="text-muted-foreground mb-6">نقدر وقتك في مشاركة رأيك معنا</p>
          <Link href="/"><Button>العودة للرئيسية</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-2">شاركنا رأيك</h1>
        <p className="text-muted-foreground mb-8">ساعدنا في تحسين المنصة</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">التصنيف</label>
            <select name="category" required className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <option value="general">اقتراح عام</option>
              <option value="bug">خطأ تقني</option>
              <option value="feature">طلب ميزة</option>
            </select>
          </div>

          <Input label="البريد الإلكتروني (اختياري)" name="email" type="email" placeholder="بريدك الإلكتروني" />

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">التقييم</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="flex items-center gap-1 cursor-pointer">
                  <input type="radio" name="rating" value={n} className="sr-only peer" />
                  <span className="text-2xl peer-checked:text-yellow-400 text-muted-foreground hover:text-yellow-400 transition-colors">{n}&#9733;</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">رسالتك</label>
            <textarea name="message" required rows={6} placeholder="اكتب ملاحظاتك هنا..." className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          </div>

          <Button type="submit" loading={loading} className="w-full">إرسال</Button>
        </form>
      </div>
    </div>
  );
}
