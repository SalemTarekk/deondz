import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "شروط الخدمة",
  description: "شروط الخدمة لمنصة ديونDZ. تعرف على شروط استخدام المنصة وحقوقك وواجباتك.",
  openGraph: { title: "شروط الخدمة - ديونDZ", description: "شروط الخدمة لمنصة ديونDZ" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-8">شروط الخدمة</h1>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">قبول الشروط</h2>
            <p>باستخدامك لمنصة ديونDZ، فإنك توافق على شروط الخدمة هذه. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام المنصة.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">وصف الخدمة</h2>
            <p>ديونDZ هي منصة إلكترونية لإدارة الديون والحسابات للمحلات التجارية. توفر المنصة أدوات لتسجيل الديون والمتابعة والتحليلات.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">الحساب</h2>
            <p>يجب عليك إنشاء حساب لاستخدام المنصة. أنت مسؤول عن الحفاظ على سرية كلمة المرور وعن جميع الأنشطة التي تحدث في حسابك.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">الاستخدام المسموح</h2>
            <p>توافق على استخدام المنصة فقط للأغراض القانونية. لا يجوز استخدام المنصة لأي نشاط غير قانوني أو احتيالي.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">الملكية الفكرية</h2>
            <p>جميع حقوق الملكية الفكرية للمنصة ومحتواها تعود لديونDZ. لا يجوز نسخ أو توزيع أو تعديل أي جزء من المنصة دون إذن خطي.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">البيانات</h2>
            <p>أنت تحتفظ بجميع حقوق بياناتك التي تدخلها في المنصة. نحن لا نمتلك بياناتك ولا نستخدمها إلا لتقديم الخدمة لك.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">إخلاء المسؤولية</h2>
            <p>نقدم المنصة &quot;كما هي&quot; دون أي ضمانات. نحن غير مسؤولين عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام المنصة.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">الإنهاء</h2>
            <p>نحتفظ بالحق في تعليق أو إنهاء حسابك إذا انتهكت شروط الخدمة. يمكنك إنهاء حسابك في أي وقت من الإعدادات.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">تعديل الشروط</h2>
            <p>قد نقوم بتعديل هذه الشروط من وقت لآخر. سنخطرك بالتغييرات عبر البريد الإلكتروني أو من خلال المنصة.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">القانون المطبق</h2>
            <p>تخضع هذه الشروط للقوانين الجزائرية. يتم حل أي نزاع عبر الوسائل الودية أولاً.</p>
          </section>

          <p className="text-muted-foreground">آخر تحديث: يونيو 2026</p>
        </div>
      </div>
    </div>
  );
}
