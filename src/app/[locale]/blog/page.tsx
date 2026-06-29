import type { Metadata } from "next";
import { prisma } from "@/shared/lib/prisma";
import { Card, CardContent } from "@/shared/ui/Card";
import Link from "next/link";
import { Calendar, User } from "lucide-react";

export const metadata: Metadata = {
  title: "المدونة",
  description: "آخر المقالات والنصائح حول إدارة الديون والحسابات للمحلات التجارية في الجزائر.",
  openGraph: { title: "المدونة - ديونDZ", description: "آخر المقالات والنصائح حول إدارة الديون" },
  twitter: { card: "summary_large_image", title: "المدونة - ديونDZ" },
};

export default async function BlogPage() {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
    select: { id: true, slug: true, title: true, excerpt: true, author: true, featuredImage: true, createdAt: true },
  });

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <Link href="/" className="text-sm text-primary hover:underline">&larr; العودة للرئيسية</Link>
        <h1 className="text-3xl font-bold mt-6 mb-2">المدونة</h1>
        <p className="text-muted-foreground mb-12">آخر المقالات والنصائح حول إدارة الديون</p>

        {articles.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">لا توجد مقالات بعد</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {articles.map((a) => (
              <Link key={a.id} href={`/blog/${a.slug}`}>
                <Card className="h-full hover:border-primary/50 transition-colors">
                  <CardContent className="space-y-3">
                    <h2 className="font-semibold text-lg">{a.title}</h2>
                    {a.excerpt && <p className="text-sm text-muted-foreground line-clamp-3">{a.excerpt}</p>}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {a.author && (
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" /> {a.author}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {new Date(a.createdAt).toLocaleDateString("ar-DZ")}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
