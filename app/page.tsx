import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Palette, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/site";
import { CostCalculator } from "@/components/calculator";
import { FilmPlayer } from "@/components/film-player";
import { JsonLd, faqJsonLd } from "@/components/json-ld";
import { ProcessSteps } from "@/components/process-steps";
import { services, steps } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { companyFilm, faqItems, filmChapters, verifiedFacts } from "@/lib/site-data";
import { getWork, homeWorkSlugs } from "@/lib/works";

const faqs = faqItems.slice(0, 4);
// Работы для главной берутся из портфолио: добавили кейс в lib/works.ts - он и здесь
const homeWorks = homeWorkSlugs.map(getWork).filter((work) => work !== undefined);

export const metadata = pageMetadata({
  title: "Порошковая покраска металла в Тюмени",
  description: "Порошковая покраска металла, профиля, дисков, дверей и ограждений в Тюмени: полный цикл на своём производстве, палитра RAL, гарантия 3 года. Расчёт стоимости за 15 минут.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__main">
            <div>
              <span className="eyebrow eyebrow--light">ПОРОШКОВАЯ ПОКРАСКА В ТЮМЕНИ</span>
              <h1>Цвет, который <span>держится.</span></h1>
              <p className="hero__lead">Защищаем металл от коррозии и придаём изделиям безупречный вид. От одной детали до промышленной партии.</p>
            </div>
            <div className="hero__bottom">
              <Link className="button button--light hero__calculate" href="/kontakti#request"><span>Рассчитать стоимость</span><ArrowUpRight aria-hidden="true" /></Link>
              <div className="hero__proof"><div><strong>{verifiedFacts.experienceYears} лет</strong><small>опыта</small></div><div><strong>{verifiedFacts.standardDays}</strong><small>типовой срок</small></div><div><strong>{verifiedFacts.warrantyYears} года</strong><small>гарантия</small></div></div>
            </div>
          </div>
          <div className="hero__side">
            <Link href="/uslugi" className="hero__card">
              <Palette size={34} />
              <div><h3>{verifiedFacts.ralColors} цветов<br />и фактур</h3><span className="link-arrow">Смотреть услуги <ArrowUpRight size={17} /></span></div>
            </Link>
            <div className="hero__card hero__card--dark">
              <ShieldCheck size={34} />
              <div><h3>Технология<br />полного цикла</h3><div className="swatches"><i style={{background:"#e23528"}}/><i style={{background:"#20489c"}}/><i style={{background:"#f4c83d"}}/><i style={{background:"#54a46f"}}/><i style={{background:"#eee"}}/></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">ЧТО МЫ КРАСИМ</span><h2>Решения для любой задачи</h2></div><p>Стойкое декоративно-защитное покрытие для частных и промышленных заказов.</p></div>
          <div className="services-grid">
            {services.map((s) => <Link className="service-card reveal" href={`/uslugi/${s.slug}`} key={s.slug}><div className="service-card__image"><Image src={s.image} alt={s.title} width={720} height={600}/><span className="service-card__price">{s.price}</span></div><div className="service-card__body"><h3>{s.title}</h3><p>{s.short}</p><div className="service-card__link">Подробнее <span><ArrowUpRight size={17}/></span></div></div></Link>)}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <CostCalculator />
        </div>
      </section>

      <section className="section section--white">
        <div className="container about">
          <div className="section__head reveal"><div><span className="eyebrow">О КОМПАНИИ</span><h2>Сделано, чтобы служить</h2></div><div className="about-lead"><p>Более 20 лет помогаем частным клиентам и бизнесу продлевать жизнь металлических изделий. Берём на себя весь цикл - от очистки до упаковки готовой партии.</p><Link className="link-arrow" href="/o-nas">Познакомиться с компанией <ArrowUpRight size={17}/></Link></div></div>
          <div className="about-film reveal"><FilmPlayer src={companyFilm.src} poster={companyFilm.poster} label={companyFilm.label} title={companyFilm.title} duration={companyFilm.duration} chapters={filmChapters}/><div className="about-film__note"><strong>2 участка</strong><span>порошковой покраски в Тюмени</span></div></div>
          <div className="stats reveal"><div className="stat"><strong>{verifiedFacts.productionArea}</strong><span>производственных площадей</span></div><div className="stat"><strong>2 участка</strong><span>порошковой покраски</span></div><div className="stat"><strong>6,8 м</strong><span>максимальная длина изделия</span></div><div className="stat"><strong>{verifiedFacts.warrantyYears} года</strong><span>гарантия на отслоение</span></div></div>
        </div>
      </section>

      <section className="section process">
        <div className="container"><div className="section__head reveal"><div><span className="eyebrow">КАК МЫ РАБОТАЕМ</span><h2>Покрытие - это процесс</h2></div><p>Соблюдаем технологию на каждом этапе, поэтому результат предсказуем и долговечен.</p></div><ProcessSteps steps={steps} /></div>
      </section>

      <section className="section">
        <div className="container"><div className="section__head section__head--with-action reveal"><div><span className="eyebrow">НАШИ РАБОТЫ</span><h2>Красим аккуратно.<br/>Показываем честно.</h2></div><Link className="link-arrow" href="/photo">Портфолио работ <ArrowUpRight size={17}/></Link></div><div className="works-grid reveal">{homeWorks.map((work) => <Link className="work" href={`/photo/${work.slug}`} key={work.slug}><Image src={work.photos[0].src} alt={work.photos[0].alt} fill sizes="(max-width: 780px) calc(100vw - 32px), 50vw"/><span className="work__label">{work.title}</span></Link>)}</div></div>
      </section>

      <section className="section section--white" id="faq"><div className="container faq"><div className="section__head section__head--with-action reveal"><div><span className="eyebrow">ВОПРОСЫ И ОТВЕТЫ</span><h2 className="faq__title"><span>Всё важное</span><span>до старта работ</span></h2></div><Link className="link-arrow" href="/info/faq">Все 13 вопросов <ArrowUpRight size={17}/></Link></div>{faqs.map((item)=><details className="reveal" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
      <CtaBand />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
