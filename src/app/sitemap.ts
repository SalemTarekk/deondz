import type { MetadataRoute } from "next";
import { prisma } from "@/shared/lib/prisma";

const BASE = "https://deondz.com";
const locales = ["ar", "fr"] as const;

const staticPages = [
  "",
  "/pricing",
  "/features",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/changelog",
  "/blog",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    select: { slug: true, updatedAt: true },
  });

  const entries: MetadataRoute.Sitemap = [];

  for (const page of staticPages) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[locale] = `${BASE}/${locale}${page}`;
    }

    entries.push({
      url: `${BASE}/ar${page}`,
      lastModified: new Date(),
      changeFrequency: page === "/blog" ? "daily" : "monthly",
      priority: page === "" ? 1 : 0.8,
      alternates: { languages },
    });
  }

  for (const article of articles) {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[locale] = `${BASE}/${locale}/blog/${article.slug}`;
    }

    entries.push({
      url: `${BASE}/ar/blog/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "weekly",
      priority: 0.6,
      alternates: { languages },
    });
  }

  return entries;
}
