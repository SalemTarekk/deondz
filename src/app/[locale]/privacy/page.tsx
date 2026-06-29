import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية لمنصة ديونDZ. تعرف على كيفية جمع وحماية واستخدام معلوماتك الشخصية.",
  openGraph: { title: "سياسة الخصوصية - ديونDZ", description: "سياسة الخصوصية لمنصة ديونDZ" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-8">سياسة الخصوصية</h1>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">مقدمة</h2>
            <p>نحن في ديونDZ نلتزم بحماية خصوصية مستخدمينا. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">المعلومات التي نجمعها</h2>
            <p>نجمع المعلومات التالية: الاسم، البريد الإلكتروني، اسم المحل التجاري، وبيانات الديون والحسابات التي تدخلها في النظام.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">كيف نستخدم معلوماتك</h2>
            <p>نستخدم معلوماتك لتوفير وتحسين خدماتنا، والتواصل معك بخصوص حسابك، وإرسال تحديثات حول المنصة.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">حماية البيانات</h2>
            <p>نستخدم إجراءات أمنية مشفرة لحماية بياناتك من الوصول غير المصرح به أو التعديل أو الكشف.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">مشاركة البيانات</h2>
            <p>لا نشارك بياناتك الشخصية مع أطراف ثالثة إلا إذا كان ذلك ضرورياً لتقديم الخدمة أو مطلوباً قانوناً.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">حقوقك</h2>
            <p>لديك الحق في الوصول إلى بياناتك وتصحيحها وحذفها في أي وقت من خلال الإعدادات في حسابك.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">تحديثات السياسة</h2>
            <p>قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني.</p>
          </section>

          <p className="text-muted-foreground">آخر تحديث: يونيو 2026</p>
        </div>
      </div>
    </div>
  );
}
