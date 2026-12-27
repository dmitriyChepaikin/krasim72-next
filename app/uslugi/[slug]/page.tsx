import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CostCalculator } from "@/components/calculator";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/components/json-ld";
import { ProcessSteps } from "@/components/process-steps";
import { RalMini, ServiceAdvantages, ServiceDelivery, ServiceFaq, ServiceReviews, ServiceWorks } from "@/components/service-blocks";
import { CtaBand, LeadForm } from "@/components/site";
import { getServicePageLayout, services, steps } from "@/lib/content";
import { formatPrice, prices } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";
import { getServiceContent } from "@/lib/service-content";
import { verifiedFacts } from "@/lib/site-data";
import { worksForService } from "@/lib/works";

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
  return pageMetadata({
    title: `${service.title} в Тюмени`,
    description,
    path: `/uslugi/${slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const layout = getServicePageLayout(slug);
  const content = getServiceContent(slug);
  const works = worksForService(slug);
  const showScope = layout.showScope ?? true;
  const showBento = layout.showBento ?? true;
  const showProcess = layout.showProcess ?? true;
  const processSteps = layout.processSteps ?? steps;
  const heroNote =
    layout.heroNote ?? "Финальная стоимость зависит от габаритов, состояния поверхности и выбранного покрытия.";
  const scopeText = layout.scope ?? "Осмотр и консультация, подготовка поверхности, нанесение покрытия, полимеризация, контроль и упаковка.";
  const crumbs = [{ label: "Главная", href: "/" }, { label: "Услуги", href: "/uslugi" }, { label: service.title }];

  return (
    <>
      <section className="page-hero page-hero--service">
        <div className="container">
          <Breadcrumbs crumbs={crumbs} />
          <div className="page-hero__row">
            <h1>{service.title} в Тюмени</h1>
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
                Получить расчёт <ArrowUpRight />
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
            {content ? <p className="service-detail__note"><strong>Цена:</strong> {content.offer.text}. Точную смету технолог составит по фото и размерам.</p> : null}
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

      {content ? (
        <section className="section">
          <div className="container content-grid">
            <h2>
              Подробнее
              <br />
              об услуге
            </h2>
            <div className="prose">
              {content.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      ) : null}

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
              <p>Площадь профиля = периметр сечения × длина. Базовый тариф - {formatPrice(prices.aluminiumSteel)} ₽/м², или от {formatPrice(prices.linearMetre)} ₽ за погонный метр. Точная цена зависит от цвета, фактуры и объёма партии.</p>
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
            <ProcessSteps steps={processSteps} clips={false} />
          </div>
        </section>
      ) : null}

      <ServiceWorks slug={slug} />

      {content ? <ServiceAdvantages items={content.advantages} /> : null}

      {content ? <RalMini codes={content.ral} /> : null}

      {content?.calculator ? (
        <section className="section" id="calculator">
          <div className="container">
            <div className="section__head reveal">
              <div>
                <span className="eyebrow">ОНЛАЙН-КАЛЬКУЛЯТОР</span>
                <h2>Сколько стоит работа</h2>
              </div>
              <p>Предварительный расчёт по базовым тарифам прайса. Точную цену технолог назовёт по фото и размерам.</p>
            </div>
            <CostCalculator initialService={content.calculator} />
          </div>
        </section>
      ) : null}

      <ServiceDelivery />

      <ServiceReviews slug={slug} />

      {content ? <ServiceFaq items={content.faq} /> : null}

      <CtaBand />

      <JsonLd data={serviceJsonLd(service, content, works)} />
      {content ? <JsonLd data={faqJsonLd(content.faq)} /> : null}
      <JsonLd data={breadcrumbJsonLd([{ name: "Главная", href: "/" }, { name: "Услуги", href: "/uslugi" }, { name: service.title, href: `/uslugi/${slug}` }])} />
    </>
  );
}
