import { requireAdmin } from "@/shared/lib/auth-utils";
import { prisma } from "@/shared/lib/prisma";
import { Card, CardContent } from "@/shared/ui/Card";
import { Users, FileText, MessageSquare, Lightbulb } from "lucide-react";
import Link from "next/link";

export default async function AdminPage() {
  await requireAdmin();

  const [userCount, articleCount, contactCount, feedbackCount] = await Promise.all([
    prisma.user.count(),
    prisma.article.count(),
    prisma.contactMessage.count(),
    prisma.feedback.count(),
  ]);

  const stats = [
    { label: "المستخدمين", value: userCount, icon: Users, href: "/admin/users", color: "text-blue-500" },
    { label: "المقالات", value: articleCount, icon: FileText, href: "/admin/blog", color: "text-emerald-500" },
    { label: "رسائل الاتصال", value: contactCount, icon: MessageSquare, href: "/admin/contact", color: "text-amber-500" },
    { label: "الاقتراحات", value: feedbackCount, icon: Lightbulb, href: "/admin/feedback", color: "text-purple-500" },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <h1 className="text-2xl font-bold">لوحة التحكم - الإدارة</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} href={s.href}>
              <Card className="hover:border-primary/50 transition-colors">
                <CardContent className="flex items-center gap-4">
                  <div className="rounded-lg bg-muted p-3">
                    <Icon className={`h-5 w-5 ${s.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{s.value}</p>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
