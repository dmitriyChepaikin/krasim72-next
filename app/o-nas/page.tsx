import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gauge, Handshake, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/site";
import { InfoCardGrid, PageHero } from "@/components/page-shell";
import { companyLinks, verifiedFacts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "О компании",
  description: "«Полимерные покрытия» - производство порошковой покраски в Тюмени. Более 20 лет опыта, 2 участка, гарантия 3 года.",
};

export default function AboutPage() {
  const values = [
    [<ShieldCheck key="i" />, "Отвечаем за результат", "Проверяем подготовку, толщину 60–80 мкм и равномерность покрытия до выдачи заказа."],
    [<Gauge key="i" />, "Работаем по технологии", "Оборудование GEMA, WURSTER, NORDSON. Соблюдаем режимы для каждого материала."],
    [<Handshake key="i" />, "Говорим честно", "Фиксируем стоимость и срок до запуска, предупреждаем о рисках исходного металла."],
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Компания" }]}
        title={<>Покрываем<br />надолго</>}
        lead="ООО «Полимерные покрытия» - команда технологов и мастеров с полным циклом порошковой окраски."
      />
      <section className="service-hero"><div className="container"><div className="service-hero__media"><Image src="/images/about.jpg" alt="Производство порошковой покраски «Полимерные покрытия»" fill sizes="100vw" /></div></div></section>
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
      <CtaBand />
    </>
  );
}
