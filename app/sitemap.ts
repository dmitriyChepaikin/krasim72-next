import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { works } from "@/lib/works";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://krasim72.ru";
  const staticPages = [
    "",
    "/uslugi",
    "/stoimost",
    "/o-nas",
    "/o-nas/otzivi",
    "/o-nas/sotrudnichestvo",
    "/napisat-direktoru",
    "/info",
    "/info/technology",
    "/info/warranty",
    "/info/dostavka",
    "/info/kraski",
    "/info/palitra",
    "/info/decor",
    "/info/faq",
    "/info/files",
    "/photo",
    "/kontakti",
    "/politika",
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })),
    ...services.map(({ slug }) => ({
      url: `${base}/uslugi/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Страницы работ портфолио
    ...works.map(({ slug }) => ({
      url: `${base}/photo/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
