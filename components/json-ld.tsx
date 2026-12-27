import { services, type Service } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import type { ServiceContent } from "@/lib/service-content";
import { company, companyRating, companyRequisites, reviewLinks } from "@/lib/site-data";
import type { Work } from "@/lib/works";

type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

export function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Единый идентификатор организации: страницы услуг и кейсы ссылаются на него
export const organizationId = absoluteUrl("/#organization");

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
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

// LocalBusiness: общий блок для всего сайта (выводится в layout)
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    description: "Порошковая покраска и декорирование металла в Тюмени: полный цикл от подготовки поверхности до упаковки готовой партии.",
    url: company.url,
    telephone: "+7-3452-49-49-17",
    email: company.email,
    image: absoluteUrl("/images/hero.jpg"),
    logo: absoluteUrl("/images/logo-wordmark.png"),
    // ИНН организации
    taxID: companyRequisites.inn,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: company.addressLocality,
      addressRegion: "Тюменская область",
      addressCountry: "RU",
    },
    geo: { "@type": "GeoCoordinates", latitude: company.geo.latitude, longitude: company.geo.longitude },
    openingHours: "Mo-Fr 08:30-17:30",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: WEEKDAYS,
      opens: "08:30",
      closes: "17:30",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+7-3452-49-49-17",
      contactType: "customer service",
      areaServed: "RU",
      availableLanguage: "Russian",
    },
    priceRange: "₽₽",
    areaServed: { "@type": "State", name: "Тюменская область" },
    sameAs: reviewLinks.map((link) => link.href),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(companyRating.value.replace(",", ".")),
      bestRating: 5,
      ratingCount: companyRating.ratingCount,
      reviewCount: companyRating.reviewCount,
    },
  };
}

// Service: отдельный блок для каждой страницы услуги с ценой из оффера
export function serviceJsonLd(service: Service, content?: ServiceContent, works: Work[] = []) {
  const url = absoluteUrl(`/uslugi/${service.slug}`);
  const offer = content?.offer;
  const priceSpecification = offer?.minPrice !== undefined
    ? { "@type": "PriceSpecification", priceCurrency: "RUB", minPrice: offer.minPrice }
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} в Тюмени`,
    serviceType: service.title,
    description: content?.paragraphs[0] ?? service.description,
    url,
    provider: { "@id": organizationId },
    areaServed: { "@type": "City", name: "Тюмень" },
    image: [service.image, ...works.flatMap((work) => work.photos.map((photo) => photo.src))].map(absoluteUrl),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "RUB",
      price: offer?.price,
      priceSpecification,
      description: offer?.text ?? service.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

// ImageGallery: страница кейса из портфолио
export function workJsonLd(work: Work) {
  const url = absoluteUrl(`/photo/${work.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: work.title,
    description: work.description.join(" "),
    url,
    image: work.photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(photo.src),
      caption: photo.alt,
    })),
    publisher: { "@id": organizationId },
    about: work.services.map((slug) => ({
      "@type": "Service",
      name: services.find((service) => service.slug === slug)?.title ?? slug,
      url: absoluteUrl(`/uslugi/${slug}`),
    })),
  };
}

// ItemList: перечень работ на странице портфолио
export function worksListJsonLd(works: Work[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Портфолио работ порошковой покраски",
    itemListElement: works.map((work, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: work.title,
      url: absoluteUrl(`/photo/${work.slug}`),
    })),
  };
}
