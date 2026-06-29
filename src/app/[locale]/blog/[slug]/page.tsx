import type { Metadata } from "next";
import { prisma } from "@/shared/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User } from "lucide-react";

type Props = { params: Promise<{ slug: string; locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: "المقال غير موجود" };
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt || "مقال من مدونة ديونDZ",
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt || "مقال من مدونة ديونDZ",
      type: "article",
      publishedTime: article.createdAt.toISOString(),
      modifiedTime: article.updatedAt.toISOString(),
      authors: article.author ? [article.author] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt || "مقال من مدونة ديونDZ",
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article || article.status !== "published") notFound();

  return (
    <div className="min-h-screen" dir="rtl">
      <article className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/blog" className="text-sm text-primary hover:underline">&larr; رجوع للمدونة</Link>

        <h1 className="text-3xl font-bold mt-6 mb-4">{article.title}</h1>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
          {article.author && (
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" /> {article.author}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> {new Date(article.createdAt).toLocaleDateString("ar-DZ")}
          </span>
        </div>

        {article.featuredImage && (
          <Image src={article.featuredImage} alt={article.title} width={800} height={400} className="w-full rounded-xl mb-8 object-cover max-h-96" />
        )}

        <div className="prose prose-sm max-w-none dark:prose-invert">
          {article.content.split("\n").map((p, i) => (
            <p key={i} className="mb-4 leading-relaxed">{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
