"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "ما هي منصة ديونDZ؟", a: "ديونDZ هي منصة جزائرية لإدارة الديون والحسابات للمحلات التجارية. تساعدك على تتبع ديون زبائنك وتسجيل المدفوعات وإصدار التقارير." },
  { q: "هل المنصة مجانية؟", a: "نعم، المنصة مجانية بالكامل في مرحلتها الحالية. سنوفر خطط مدفوعة بمميزات إضافية في المستقبل." },
  { q: "هل بياناتي آمنة؟", a: "نعم، جميع البيانات مشفرة ومحمية بأعلى معايير الأمان. لا نشارك بياناتك مع أي طرف ثالث." },
  { q: "هل تدعم المنصة اللغة الفرنسية؟", a: "نعم، المنصة تدعم اللغتين العربية والفرنسية. يمكنك التبديل بينهما بسهولة." },
  { q: "كيف يمكنني تصدير التقارير؟", a: "يمكنك تصدير التقارير بصيغة PDF أو Excel من لوحة التحكم في قسم التقارير." },
  { q: "هل يمكنني إضافة عدة زبائن؟", a: "نعم، يمكنك إضافة عدد غير محدود من الزبائن والديون." },
  { q: "كيف أسجل مدفوعات جزئية؟", a: "من صفحة الدين، يمكنك تسجيل مدفوعات جزئية وسيتم تحديث المبلغ المتبقي تلقائياً." },
  { q: "هل يمكنني حذف زبون أو دين؟", a: "نعم، يمكنك حذف أي زبون أو دين من لوحة التحكم." },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4">الأسئلة الشائعة</h1>
        <p className="text-muted-foreground mb-12">إجابات لأكثر الأسئلة شيوعاً حول منصة ديونDZ</p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-4 text-right font-medium"
              >
                {faq.q}
                <ChevronDown className={`h-4 w-4 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <div className="px-4 pb-4 text-sm text-muted-foreground">{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">لم تجد إجابة لسؤالك؟</p>
          <Link href="/contact" className="text-primary hover:underline">اتصل بنا</Link>
        </div>
      </div>
    </div>
  );
}
