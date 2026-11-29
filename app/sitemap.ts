
import type { MetadataRoute } from "next";

const baseUrl = "https://halim-portfolio.vercel.app";

const locales = ["en", "ar", "tr", "de", "es"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        tr: `${baseUrl}/tr`,
        de: `${baseUrl}/de`,
        es: `${baseUrl}/es`,
      },
    },
  }));
}
