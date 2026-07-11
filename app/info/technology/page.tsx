import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site";
import { PageHero, ProseSection } from "@/components/page-shell";
import { steps } from "@/lib/content";
import { verifiedFacts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Технология порошковой покраски",
  description: "Подготовка, нанесение 60–80 мкм, полимеризация, охлаждение и контроль. Оборудование GEMA, WURSTER, NORDSON.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Технология" }]}
        title={<>Технология<br />покрытия</>}
        lead="Порошковая окраска без растворителей - но результат зависит от точности каждого этапа."
      />
      <section className="service-hero"><div className="container"><div className="service-hero__media"><Image src="/images/technology.jpg" alt="Процесс нанесения порошковой краски" fill sizes="100vw" /></div></div></section>
      <ProseSection eyebrow="О МЕТОДЕ" title={<>Почему порошковая<br />краска служит дольше</>}>
        <p>Сухой порошок заряжается электростатически и притягивается к заземлённой детали. В печи частицы плавятся и формируют монолитную плёнку толщиной 60–80 мкм.</p>
        <p>На производстве более {verifiedFacts.productionArea} площадей, печь до {verifiedFacts.ovenSize}, оборудование GEMA, WURSTER и NORDSON. После полимеризации изделия охлаждаются, проверяются и упаковываются.</p>
        <p>Подробнее о гарантии - <Link href="/info/warranty">гарантийные обязательства</Link>, о красках - <Link href="/info/kraski">поставщики</Link>.</p>
      </ProseSection>
      <section className="section process">
        <div className="container">
          <div className="section__head"><div><span className="eyebrow">ЭТАПЫ ПРОИЗВОДСТВА</span><h2>От металла до покрытия</h2></div></div>
          <div className="steps">{steps.map(([n, t, d]) => <div className="step reveal" key={n}><span className="step__num">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
