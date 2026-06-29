import Link from "next/link";
import { Button } from "@/shared/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" dir="rtl">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-2">الصفحة غير موجودة</h2>
        <p className="text-muted-foreground mb-8">عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها</p>
        <div className="flex gap-3 justify-center">
          <Link href="/"><Button>العودة للرئيسية</Button></Link>
          <Link href="/dashboard"><Button variant="outline">لوحة التحكم</Button></Link>
        </div>
      </div>
    </div>
  );
}
