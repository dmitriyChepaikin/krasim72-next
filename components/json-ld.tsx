type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

export function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://krasim72.ru${item.href}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceJsonLd(service: { title: string; description: string; slug: string; price: string; image: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} в Тюмени`,
    description: service.description,
    provider: { "@type": "LocalBusiness", name: "Полимерные покрытия" },
    areaServed: "Тюмень",
    url: `https://krasim72.ru/uslugi/${service.slug}`,
    image: `https://krasim72.ru${service.image}`,
    offers: { "@type": "Offer", priceCurrency: "RUB", price: service.price.replace(/[^\d]/g, "") || "0", description: service.price },
  };
}
