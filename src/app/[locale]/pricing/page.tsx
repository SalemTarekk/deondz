import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "الأسعار",
  description: "خطط أسعار ديونDZ. ابدأ مجاناً مع مميزات غير محدودة. خطط مدفوعة قريباً.",
  openGraph: { title: "الأسعار - ديونDZ", description: "خطط أسعار ديونDZ - ابدأ مجاناً" },
  twitter: { card: "summary_large_image", title: "الأسعار - ديونDZ" },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4">الأسعار</h1>
        <p className="text-muted-foreground mb-12">اختر الخطة المناسبة لمحلك التجاري</p>

        <div className="mx-auto max-w-md">
          <div className="rounded-xl border-2 border-primary p-8 bg-card">
            <h2 className="text-2xl font-bold mb-2">مجاني</h2>
            <p className="text-5xl font-bold mb-6">0 د.ج</p>
            <p className="text-sm text-muted-foreground mb-6">ابدأ الآن بدون أي تكلفة</p>
            <ul className="space-y-3 mb-8">
              {[
                "إدارة غير محدودة للزبائن",
                "تسجيل الديون والمدفوعات",
                "تقارير وتحليلات أساسية",
                "دعم اللغتين العربية والفرنسية",
                "الوضع الليلي",
                "تصدير التقارير PDF و Excel",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/auth/register">
              <Button className="w-full" size="lg">ابدأ مجاناً</Button>
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="font-semibold mb-2">خطط إضافية قريباً</h3>
          <p className="text-sm text-muted-foreground">نعمل على إضافة خطط مدفوعة بمميزات إضافية</p>
        </div>
      </div>
    </div>
  );
}
