import type { Metadata, Viewport } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import localFont from "next/font/local";

const cairo = localFont({
  src: "../../public/fonts/Cairo-VariableFont_slnt,wght.ttf",
  display: "swap",
  variable: "--font-cairo",
  weight: "100 1000",
});

const siteUrl = "https://halim-portfolio.vercel.app";
const siteName = "Halim Shabalout Portfolio";

const ogLocales: Record<string, string> = {
  en: "en_US",
  ar: "ar_SA",
  tr: "tr_TR",
  de: "de_DE",
  es: "es_ES",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({
    locale,
    namespace: "SEO",
  });

  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, `/${item}`]),
  );

  const alternateLocales = routing.locales
    .filter((item) => item !== locale)
    .map((item) => ogLocales[item]);

  return {
    metadataBase: new URL(siteUrl),

    title: {
      absolute: t("title"),
    },

    description: t("description"),

    verification: {
      google: "hte6DbkMp91aeOs7NKcUlIOVzHxuQnjjmS09REmFXWo",
    },

    keywords: [
      "Halim Shabalout",
      "Full-Stack Software Engineer",
      "Full-Stack Developer",
      "Software Engineer",
      "Web Developer",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "REST API",
      "AI",
      "AI Integration",
      "Jeddah",
      "Saudi Arabia",
    ],

    authors: [{ name: "Halim Shabalout", url: siteUrl }],
    creator: "Halim Shabalout",
    publisher: "Halim Shabalout",
    applicationName: siteName,
    category: "Technology",

    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...languages,
        "x-default": "/en",
      },
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },

    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: `${siteUrl}/${locale}`,
      siteName,
      locale: ogLocales[locale],
      alternateLocale: alternateLocales,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Halim Shabalout — Full-Stack Software Engineer",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: ["/og-image.jpg"],
    },

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Halim Shabalout",
      url: siteUrl,
      jobTitle: "Full-Stack Software Engineer",
      description:
        "Full-Stack Software Engineer specializing in TypeScript, Next.js, NestJS, React, Node.js, and AI-powered web applications.",
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Development",
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "MySQL",
        "Prisma",
        "REST APIs",
        "Artificial Intelligence",
        "AI Integration",
      ],
      sameAs: [
        "https://www.linkedin.com/in/halim-shabalout-372a24215/",
        "https://github.com/halimShabalout",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jeddah",
        addressCountry: "SA",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description:
        "Personal portfolio of Halim Shabalout, Full-Stack Software Engineer.",
      inLanguage: routing.locales,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      about: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className={`${cairo.className} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
