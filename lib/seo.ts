import type { Metadata } from "next";
import { company } from "@/lib/site-data";

// Адреса, Open Graph и Twitter Card. Next.js заменяет openGraph/twitter целиком,
// когда страница задаёт свой объект, - поэтому каждая страница собирает их целиком.
export function pageMetadata({
  title,
  description,
  path,
  image = "/images/hero.jpg",
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const socialTitle = `${title} | ${company.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "ru_RU",
      siteName: company.name,
      url: path,
      title: socialTitle,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string) {
  return `${company.url}${path}`;
}
