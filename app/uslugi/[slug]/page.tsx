import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand, LeadForm } from "@/components/site";
import { JsonLd, serviceJsonLd } from "@/components/json-ld";
import { getServicePageLayout, services, steps } from "@/lib/content";
import { verifiedFacts } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const layout = getServicePageLayout(slug);
  const description =
    layout.metaDescription ??
    `${service.description} Цена ${service.price}. Расчёт за 15 минут, гарантия ${verifiedFacts.warrantyYears} года.`;
  return {
    title: `${service.title} в Тюмени`,
    description,
    openGraph: { images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const layout = getServicePageLayout(slug);
  const showScope = layout.showScope ?? true;
  const showBento = layout.showBento ?? true;
  const showProcess = layout.showProcess ?? true;
  const processSteps = layout.processSteps ?? steps;
  const heroNote =
    layout.heroNote ?? "Финальная стоимость зависит от габаритов, состояния поверхности и выбранного покрытия.";
  const scopeText = layout.scope ?? "Осмотр и консультация, подготовка поверхности, нанесение покрытия, полимеризация, контроль и упаковка.";

  return (
    <>
      <section className="page-hero page-hero--service">
        <div className="container">
          <Breadcrumbs crumbs={[{ label: "Главная", href: "/" }, { label: "Услуги", href: "/uslugi" }, { label: service.title }]} />
          <div className="page-hero__row">
            <h1>{service.title}</h1>
            <p>{service.description}</p>
          </div>
        </div>
      </section>

      <section className="service-hero">
        <div className="container">
          <div className="service-hero__media">
            <Image priority src={service.image} alt={`${service.title} - Полимерные покрытия, Тюмень`} fill sizes="(max-width: 768px) 100vw, 1240px" />
            <div className="service-hero__overlay">
              <div>
                <strong>{service.price}</strong>
                <p>{heroNote}</p>
              </div>
              <Link className="button button--light" href="#request">
                Получить  расчёт <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container service-detail">
          <div className="reveal">
            <span className="eyebrow">ОБ УСЛУГЕ</span>
            <h2>{layout.aboutHeading}</h2>
            <p>
              {service.description} {service.extra}
            </p>
            <ul className="feature-list">
              {service.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {showScope ? (
              <>
                <h3>{layout.scopeTitle ?? "Что входит в работу"}</h3>
                <p>{scopeText}</p>
              </>
            ) : null}
            {layout.pricingBlock === "service-price" && layout.pricingNote ? (
              <p className="service-detail__note">{layout.pricingNote}</p>
            ) : null}
            {layout.relatedLinks && layout.relatedLinks.length > 0 ? (
              <div className="service-detail__links">
                {layout.relatedLinks.map((link) => (
                  <Link className="link-arrow" href={link.href} key={link.href}>
                    {link.label} <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div id="request">
            <LeadForm variant="service" />
          </div>
        </div>
      </section>

      {showBento ? (
        <section className="section service-info">
          <div className="container">
            <div className="section__head reveal">
              <div>
                <span className="eyebrow">{layout.bentoEyebrow ?? "МАТЕРИАЛ И ПОКРЫТИЕ"}</span>
                <h2>{layout.bentoHeading ?? "Настраиваем технологию под задачу"}</h2>
              </div>
              <p>{layout.bentoSubheading ?? "До запуска согласуем подготовку, цвет, фактуру и требования к упаковке."}</p>
            </div>
            <div className="service-bento">
              <div className="service-bento__visual reveal">
                <Image src={service.image} alt={`${service.title} - Полимерные покрытия`} fill sizes="(max-width: 780px) 100vw, 34vw" />
                <span className="service-bento__visual-caption">{layout.bentoVisualCaption ?? "Реальный материал\nи фактура поверхности"}</span>
              </div>
              <article className="service-bento__applications reveal">
                <span className="service-bento__marker">01 / ПРИМЕНЕНИЕ</span>
                <h3>Что можно обработать</h3>
                <ul>
                  {service.applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="service-bento__preparation reveal">
                <span className="service-bento__marker">02 / ОСНОВАНИЕ</span>
                <h3>Подготовка поверхности</h3>
                <p>{service.preparation}</p>
              </article>
              <article className="service-bento__coating reveal">
                <span className="service-bento__marker">{layout.finishMarker ?? "03 / ФИНИШ"}</span>
                <h3>{layout.finishTitle ?? "Покрытие и результат"}</h3>
                <p>{service.coating}</p>
              </article>
            </div>
          </div>
        </section>
      ) : null}

      {layout.pricingBlock === "profile-linear" ? (
        <section className="section section--white">
          <div className="container content-grid">
            <h2>
              Расчёт
              <br />
              по погонному метру
            </h2>
            <div className="prose">
              <p>Площадь профиля = периметр сечения × длина. Базовый тариф - от 40 ₽/п. м. Точная цена зависит от цвета, фактуры и объёма партии.</p>
              <Link className="link-arrow" href="/stoimost">
                Смотреть прайс <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {layout.pricingBlock === "wheels-package" ? (
        <section className="section section--white">
          <div className="container content-grid">
            <h2>
              Цена за
              <br />
              комплект
            </h2>
            <div className="prose">
              <p>
                {layout.pricingNote ??
                  "Стоимость указана за комплект из 4 дисков и включает подготовку, грунт, цвет, лак и упаковку."}
              </p>
              <Link className="link-arrow" href="/stoimost">
                Смотреть прайс <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {showProcess ? (
        <section className="section process">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">{layout.processEyebrow ?? "ПОЛНЫЙ ЦИКЛ"}</span>
                <h2>{layout.processHeading ?? "Как проходит заказ"}</h2>
              </div>
            </div>
            <div className="steps">
              {processSteps.map(([n, t, d]) => (
                <div className="step reveal" key={n}>
                  <span className="step__num">{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
