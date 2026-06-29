"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Card, CardHeader, CardContent } from "@/shared/ui/Card";
import { useSession } from "@/features/auth/auth-client";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          storeName: data.get("storeName"),
        }),
      });
      if (res.ok) {
        setMsg("تم حفظ التعديلات");
      } else {
        setMsg("حدث خطأ");
      }
    } catch {
      setMsg("حدث خطأ");
    }
    setLoading(false);
  }

  if (!session) return null;

  return (
    <div className="space-y-6 max-w-2xl" dir="rtl">
      <h1 className="text-2xl font-bold">الإعدادات</h1>

      {msg && (
        <div className={`rounded-lg p-3 text-sm ${msg === "تم حفظ التعديلات" ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200" : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"}`}>
          {msg}
        </div>
      )}

      <Card>
        <CardHeader>
          <h2 className="font-semibold">الملف الشخصي</h2>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="الاسم" name="name" defaultValue={session.user.name || ""} required />
            <Input label="البريد الإلكتروني" value={session.user.email || ""} disabled />
            <Input label="اسم المحل" name="storeName" defaultValue={(session.user as { storeName?: string }).storeName || ""} placeholder="اسم محلك التجاري" />
            <Button type="submit" loading={loading}>حفظ التعديلات</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
