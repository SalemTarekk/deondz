import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing, getPathname } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const rtlLocales = ["ar"];

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pathname = "/";
  const canonical = getPathname({ locale, href: pathname });

  return {
    title: {
      template: "%s | ديونDZ",
      default: "ديونDZ - إدارة الديون والحسابات",
    },
    description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
    metadataBase: new URL("https://deondz.com"),
    alternates: {
      canonical,
      languages: {
        ar: getPathname({ locale: "ar", href: pathname }),
        fr: getPathname({ locale: "fr", href: pathname }),
      },
    },
    openGraph: {
      title: "ديونDZ - إدارة الديون والحسابات",
      description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
      type: "website",
      locale: locale === "ar" ? "ar_DZ" : "fr_FR",
      siteName: "ديونDZ",
    },
    twitter: {
      card: "summary_large_image",
      title: "ديونDZ - إدارة الديون والحسابات",
      description: "منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;
  const messages = await getMessages();
  const dir = rtlLocales.includes(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className="h-full" suppressHydrationWarning>
      <body className="h-full antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
