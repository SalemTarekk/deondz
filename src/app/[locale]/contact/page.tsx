"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { submitContact } from "./actions";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    await submitContact(data);
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4">اتصل بنا</h1>
        <p className="text-muted-foreground mb-8">لديك سؤال أو اقتراح؟ تواصل معنا</p>

        {submitted ? (
          <div className="rounded-xl border border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950 p-6 text-center">
            <p className="font-semibold text-emerald-800 dark:text-emerald-200">تم استلام رسالتك بنجاح!</p>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-2">سنرد عليك في أقرب وقت ممكن</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="الاسم" name="name" required placeholder="اسمك الكامل" />
            <Input label="البريد الإلكتروني" name="email" type="email" required placeholder="بريدك الإلكتروني" />
            <Input label="الموضوع" name="subject" required placeholder="موضوع الرسالة" />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">الرسالة</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="اكتب رسالتك هنا..."
                className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <Button type="submit" loading={loading} className="w-full">إرسال</Button>
          </form>
        )}
      </div>
    </div>
  );
}
