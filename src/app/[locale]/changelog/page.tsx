import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/shared/ui/Badge";

export const metadata: Metadata = {
  title: "سجل التحديثات",
  description: "سجل التحديثات والإضافات على منصة ديونDZ. تعرف على آخر المميزات والتحسينات.",
  openGraph: { title: "سجل التحديثات - ديونDZ", description: "سجل التحديثات والإضافات على منصة ديونDZ" },
};

const versions = [
  {
    version: "0.1.0",
    date: "يونيو 2026",
    type: "initial",
    changes: [
      "إطلاق المنصة رسمياً",
      "إدارة الزبائن (إضافة، تعديل، حذف، بحث)",
      "إدارة الديون (تسجيل الديون والمدفوعات)",
      "لوحة تحكم مع إحصائيات ورسوم بيانية",
      "تقارير بصيغة PDF و Excel",
      "دعم اللغتين العربية والفرنسية",
      "الوضع الليلي",
      "نظام تسجيل الدخول الآمن",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-2">سجل التحديثات</h1>
        <p className="text-muted-foreground mb-12">آخر التحديثات والإضافات على منصة ديونDZ</p>

        <div className="space-y-8">
          {versions.map((v) => (
            <div key={v.version} className="border-r-2 border-primary pr-6 relative">
              <div className="absolute -right-[9px] top-1 h-4 w-4 rounded-full bg-primary" />
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold">v{v.version}</h2>
                <Badge variant="success">{v.type === "initial" ? "إطلاق" : "تحديث"}</Badge>
                <span className="text-sm text-muted-foreground">{v.date}</span>
              </div>
              <ul className="space-y-2">
                {v.changes.map((c, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
