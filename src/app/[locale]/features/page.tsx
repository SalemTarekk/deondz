import type { Metadata } from "next";
import Link from "next/link";
import { Users, CreditCard, BarChart3, LineChart, Moon, Languages, Download, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "المميزات",
  description: "اكتشف مميزات ديونDZ: إدارة الزبائن، تتبع الديون، تقارير شاملة، تحليلات متقدمة، تصدير PDF و Excel، والوضع الليلي.",
  openGraph: { title: "المميزات - ديونDZ", description: "اكتشف مميزات ديونDZ لإدارة الديون والحسابات" },
  twitter: { card: "summary_large_image", title: "المميزات - ديونDZ", description: "اكتشف مميزات ديونDZ لإدارة الديون والحسابات" },
};

const features = [
  {
    icon: Users, title: "إدارة الزبائن", desc: "أضف زبائنك بسهولة مع إمكانية البحث والتصفية. تابع ديون كل زبون بشكل منفصل مع عرض إجمالي الديون والمدفوعات.",
  },
  {
    icon: CreditCard, title: "تتبع الديون", desc: "سجل الديون مع تحديد المبلغ وتاريخ الاستحقاق. تابع حالة كل دين (نشط، مدفوع، متأخر) وقم بتسجيل المدفوعات الجزئية.",
  },
  {
    icon: BarChart3, title: "تقارير شاملة", desc: "تقارير مفصلة عن الديون والمدفوعات والزبائن. اعرض إحصائيات شاملة عن أداء محلك التجاري.",
  },
  {
    icon: LineChart, title: "تحليلات متقدمة", desc: "رسوم بيانية تفاعلية تعرض توزيع الديون وحالة المدفوعات. تتبع الاتجاهات الشهرية والسنوية.",
  },
  {
    icon: Download, title: "تصدير التقارير", desc: "صدر تقاريرك بصيغة PDF أو Excel لمشاركتها مع المحاسب أو حفظها للرجوع إليها لاحقاً.",
  },
  {
    icon: Moon, title: "الوضع الليلي", desc: "واجهة مريحة للعين مع دعم كامل للوضع المظلم. يمكن التبديل بين الوضع الفاتح والداكن بنقرة واحدة.",
  },
  {
    icon: Languages, title: "دعم اللغات", desc: "المنصة متاحة باللغة العربية والفرنسية. واجهة متكاملة مع دعم الكتابة من اليمين لليسار.",
  },
  {
    icon: Shield, title: "آمن وموثوق", desc: "بياناتك مشفرة ومحمية بأعلى معايير الأمان. نظام تسجيل دخول آمن مع حماية كاملة للبيانات.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4">مميزات ديونDZ</h1>
        <p className="text-muted-foreground mb-12">كل ما تحتاجه لإدارة ديون محلك التجاري في مكان واحد</p>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-xl border p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="font-semibold mb-2 text-lg">{f.title}</h2>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
