import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd, workJsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/site";
import { WorkCard } from "@/components/work-card";
import { WorkGallery } from "@/components/work-gallery";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getServiceContent } from "@/lib/service-content";
import { getWork, works } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

// Страницы работ генерируются из списка в lib/works.ts
export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return pageMetadata({
    title: work.title,
    description: work.summary,
    path: `/photo/${slug}`,
    image: work.photos[0]?.src,
    type: "article",
  });
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const relatedServices = services.filter((service) => work.services.includes(service.slug));
  const primaryService = relatedServices[0];
  const offer = primaryService ? getServiceContent(primaryService.slug)?.offer : undefined;
  const related = works
    .filter((item) => item.slug !== work.slug && (item.category === work.category || item.services.some((service) => work.services.includes(service))))
    .slice(0, 3);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs crumbs={[{ label: "Главная", href: "/" }, { label: "Работы", href: "/photo" }, { label: work.title }]} />
          <div className="page-hero__row">
            <h1>{work.title}</h1>
            <p>{work.summary}</p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container work-case">
          <WorkGallery photos={work.photos} title={work.title} />
          <aside className="work-case__side reveal">
            <span className="eyebrow">{work.category}</span>
            {work.description.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            {offer ? <p className="work-case__price"><strong>Цена услуги:</strong> {offer.text}</p> : null}
            {relatedServices.length ? (
              <div className="work-case__services">
                {relatedServices.map((service) => (
                  <Link className="catalog-intro__chip" href={`/uslugi/${service.slug}`} key={service.slug}>
                    {service.title} <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}
            {primaryService ? (
              <Link className="button button--light" href={`/uslugi/${primaryService.slug}#request`}>
                Запросить такую же работу <ArrowUpRight />
              </Link>
            ) : null}
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section">
          <div className="container">
            <div className="section__head reveal">
              <div>
                <span className="eyebrow">ЕЩЁ РАБОТЫ</span>
                <h2>Похожие работы</h2>
              </div>
            </div>
            <div className="works-cards">
              {related.map((item) => <WorkCard work={item} key={item.slug} />)}
            </div>
            <p className="info-footnote reveal"><Link className="link-arrow" href="/photo">Все работы <ArrowUpRight size={17} /></Link></p>
          </div>
        </section>
      ) : null}

      <CtaBand />

      <JsonLd data={workJsonLd(work)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Главная", href: "/" }, { name: "Работы", href: "/photo" }, { name: work.title, href: `/photo/${work.slug}` }])} />
    </>
  );
}
