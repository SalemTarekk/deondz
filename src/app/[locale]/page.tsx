import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import {
  Users, CreditCard, BarChart3, LineChart, Moon, Languages,
  CheckCircle, ChevronDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "ديونDZ - إدارة الديون والحسابات",
  description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر. تتبع الديون والمدفوعات والتقارير بسهولة.",
  openGraph: {
    title: "ديونDZ - إدارة الديون والحسابات",
    description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
    type: "website",
    locale: "ar_DZ",
    siteName: "ديونDZ",
  },
  twitter: {
    card: "summary_large_image",
    title: "ديونDZ - إدارة الديون والحسابات",
    description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
  },
};

const features = [
  { icon: Users, title: "إدارة الزبائن", desc: "إضافة وتنظيم بيانات زبائنك بسهولة مع إمكانية البحث والتعديل" },
  { icon: CreditCard, title: "تتبع الديون", desc: "تسجيل الديون والمبالغ المدفوعة مع متابعة حالة كل دين" },
  { icon: BarChart3, title: "تقارير شاملة", desc: "تقارير مفصلة عن الديون والمدفوعات والزبائن" },
  { icon: LineChart, title: "تحليلات متقدمة", desc: "رسوم بيانية وإحصائيات لفهم أداء محلك التجاري" },
  { icon: Moon, title: "الوضع الليلي", desc: "واجهة مريحة للعين مع دعم كامل للوضع المظلم" },
  { icon: Languages, title: "متعدد اللغات", desc: "دعم اللغتين العربية والفرنسية مع واجهة من اليمين لليسار" },
];

const steps = [
  { num: "١", title: "أضف زبائنك", desc: "سجل بيانات زبائنك في النظام بسهولة" },
  { num: "٢", title: "سجل الديون", desc: "أضف الديون مع تحديد المبلغ وتاريخ الاستحقاق" },
  { num: "٣", title: "تابع المدفوعات", desc: "سجل المدفوعات وتابع حالة كل دين في الوقت الحقيقي" },
];

const faqs = [
  { q: "هل المنصة مجانية؟", a: "نعم، المنصة مجانية بالكامل في مرحلتها الحالية. سنوفر خطط مدفوعة في المستقبل." },
  { q: "هل بياناتي آمنة؟", a: "نعم، جميع البيانات مشفرة ومحمية. لا نشارك بياناتك مع أي طرف ثالث." },
  { q: "هل تدعم المنصة اللغة الفرنسية؟", a: "نعم، المنصة تدعم اللغتين العربية والفرنسية." },
  { q: "كيف يمكنني تصدير التقارير؟", a: "يمكنك تصدير التقارير بصيغة PDF أو Excel من لوحة التحكم." },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ديونDZ",
    url: "https://deondz.com",
    description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "DZD" },
    author: { "@type": "Organization", name: "ديونDZ" },
    inLanguage: ["ar", "fr"],
  };

  return (
    <div className="min-h-screen" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-xl font-bold">ديونDZ</Link>
          <nav className="flex items-center gap-4">
            <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground">المميزات</Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">الأسعار</Link>
            <Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground">الأسئلة الشائعة</Link>
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground">تسجيل الدخول</Link>
            <Link href="/auth/register">
              <Button size="sm">إنشاء حساب</Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            إدارة الديون{" "}
            <span className="text-primary">بكل سهولة</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            منصة ديونDZ تساعد المحلات التجارية في الجزائر على تتبع الديون وإدارة الحسابات
            بسهولة مع تقارير وتحليلات متقدمة
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg">ابدأ مجاناً</Button>
            </Link>
            <Link href="/features">
              <Button variant="outline" size="lg">اكتشف المميزات</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">مميزات المنصة</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-xl border p-6 hover:border-primary/50 transition-colors">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">كيف يعمل؟</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {s.num}
                </div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b py-20 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">الأسعار</h2>
          <div className="mx-auto max-w-md">
            <div className="rounded-xl border-2 border-primary p-8 bg-card">
              <h3 className="text-xl font-bold mb-2">مجاني</h3>
              <p className="text-4xl font-bold mb-4">0 د.ج</p>
              <ul className="space-y-3 text-right mb-6">
                {["إدارة غير محدودة للزبائن", "تسجيل الديون والمدفوعات", "تقارير وتحليلات", "دعم اللغتين العربية والفرنسية", "الوضع الليلي"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/auth/register">
                <Button className="w-full">ابدأ الآن</Button>
              </Link>
              <p className="text-xs text-muted-foreground mt-3">خطط مدفوعة قريباً</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border p-4 [&[open]]:border-primary/50">
                <summary className="flex cursor-pointer items-center justify-between font-medium">
                  {faq.q}
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h4 className="font-bold mb-4">ديونDZ</h4>
              <p className="text-sm text-muted-foreground">منصة إدارة الديون والحسابات للمحلات التجارية في الجزائر</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/pricing" className="hover:text-foreground">الأسعار</Link></li>
                <li><Link href="/features" className="hover:text-foreground">المميزات</Link></li>
                <li><Link href="/faq" className="hover:text-foreground">الأسئلة الشائعة</Link></li>
                <li><Link href="/changelog" className="hover:text-foreground">سجل التحديثات</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/contact" className="hover:text-foreground">اتصل بنا</Link></li>
                <li><Link href="/privacy" className="hover:text-foreground">سياسة الخصوصية</Link></li>
                <li><Link href="/terms" className="hover:text-foreground">شروط الخدمة</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">المدونة</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} ديونDZ. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
