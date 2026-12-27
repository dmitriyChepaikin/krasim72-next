import Image from "next/image";
import { Gauge, Handshake, ShieldCheck } from "lucide-react";
import { InfoCardGrid, PageHero } from "@/components/page-shell";
import { Requisites } from "@/components/requisites";
import { CtaBand } from "@/components/site";
import { pageMetadata } from "@/lib/seo";
import { companyLinks, verifiedFacts } from "@/lib/site-data";
import { aboutHeroPhoto, aboutShopPhotos } from "@/lib/works";

export const metadata = pageMetadata({
  title: "О компании",
  description: `«Полимерные покрытия» - производство порошковой покраски в Тюмени. Более 20 лет опыта, 2 участка, ${verifiedFacts.productionArea} площадей, гарантия ${verifiedFacts.warrantyYears} года. Реквизиты и фото цеха.`,
  path: "/o-nas",
  image: aboutHeroPhoto.src,
});

// Живые кадры цеха из фильма о производстве: навешивание, ванны подготовки, напыление, упаковка
const shopPhotos = aboutShopPhotos;

export default function AboutPage() {
  const values = [
    [<ShieldCheck key="i" />, "Отвечаем за результат", "Проверяем подготовку, толщину 60–80 мкм и равномерность покрытия до выдачи заказа."],
    [<Gauge key="i" />, "Работаем по технологии", "Оборудование GEMA, WURSTER, NORDSON. Соблюдаем режимы для каждого материала."],
    [<Handshake key="i" />, "Говорим честно", "Фиксируем стоимость и срок до запуска, предупреждаем о рисках исходного металла."],
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Компания", href: "/o-nas" }]}
        title={<>Покрываем<br />надолго</>}
        lead="ООО «Полимерные покрытия» - команда технологов и мастеров с полным циклом порошковой окраски."
      />
      <section className="service-hero"><div className="container"><div className="service-hero__media"><Image src={aboutHeroPhoto.src} alt={aboutHeroPhoto.alt} fill sizes="100vw" priority /></div></div></section>
      <section className="section section--sand">
        <div className="container content-grid">
          <h2>Более {verifiedFacts.experienceYears} лет<br />работаем с металлом</h2>
          <div className="prose surface-panel">
            <span className="eyebrow">НАША ИСТОРИЯ</span>
            <p>Одно из крупных предприятий порошкового окрашивания металла в Тюмени. На двух производственных участках более {verifiedFacts.productionArea} площадей и специализированное оборудование GEMA.</p>
            <p>Работаем с частными клиентами, производителями металлоконструкций, фасадными компаниями, мебельными цехами и автосервисами. Используем краски AkzoNobel, Jotun, Teknos и NEOKEM.</p>
            <p>Гарантия - {verifiedFacts.warrantyYears} года на отслоение покрытия при соблюдении эксплуатации. Типовой срок - {verifiedFacts.standardDays}.</p>
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">ПРОИЗВОДСТВО</span><h2>Как это выглядит у нас в цехе</h2></div><p>Кадры с производства: навешивание профиля, ванны подготовки поверхности, напыление порошка и упаковка готовых изделий.</p></div>
          <div className="about-photos">{shopPhotos.map((photo) => <figure className="about-photos__item reveal" key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 780px) calc(50vw - 22px), 24vw" /></figure>)}</div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container">
          <div className="section__head"><div><span className="eyebrow">РАЗДЕЛЫ</span><h2>Компания подробнее</h2></div></div>
          <InfoCardGrid items={companyLinks.slice(1)} />
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <div className="section__head"><div><span className="eyebrow">НАШИ ПРИНЦИПЫ</span><h2>На чём держится качество</h2></div></div>
          <div className="value-grid">{values.map(([icon, title, text]) => <div className="value-card reveal" key={String(title)}><span>{icon}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>
      <Requisites />
      <CtaBand />
    </>
  );
}
