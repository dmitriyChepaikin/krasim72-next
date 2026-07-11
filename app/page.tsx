import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Palette, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/site";
import { CostCalculator } from "@/components/calculator";
import { services, steps } from "@/lib/content";
import { faqItems, verifiedFacts } from "@/lib/site-data";

const faqs = faqItems.slice(0, 4);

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
        <div className="container about-grid">
          <div className="about-media reveal"><Image src="/images/about.jpg" alt="Цех порошковой покраски «Полимерные покрытия»" width={720} height={900}/><div className="about-media__note"><strong>2 участка</strong><span>порошковой покраски в Тюмени</span></div></div>
          <div className="about-copy reveal"><span className="eyebrow">О КОМПАНИИ</span><h2>Сделано, чтобы служить</h2><p>Более 20 лет помогаем частным клиентам и бизнесу продлевать жизнь металлических изделий. Берём на себя весь цикл - от очистки до упаковки готовой партии.</p><div className="stats"><div className="stat"><strong>{verifiedFacts.productionArea}</strong><span>производственных площадей</span></div><div className="stat"><strong>2 участка</strong><span>порошковой покраски</span></div><div className="stat"><strong>6,8 м</strong><span>максимальная длина изделия</span></div><div className="stat"><strong>{verifiedFacts.warrantyYears} года</strong><span>гарантия на отслоение</span></div></div><Link className="link-arrow" href="/o-nas">Познакомиться с компанией <ArrowUpRight size={17}/></Link></div>
        </div>
      </section>

      <section className="section process">
        <div className="container"><div className="section__head reveal"><div><span className="eyebrow">КАК МЫ РАБОТАЕМ</span><h2>Покрытие - это процесс</h2></div><p>Соблюдаем технологию на каждом этапе, поэтому результат предсказуем и долговечен.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step reveal" key={n}><span className="step__num">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div>
      </section>

      <section className="section">
        <div className="container"><div className="section__head section__head--with-action reveal"><div><span className="eyebrow">НЕДАВНИЕ РАБОТЫ</span><h2>Красим аккуратно.<br/>Показываем честно.</h2></div><Link className="link-arrow" href="/photo">Вся галерея <ArrowUpRight size={17}/></Link></div><div className="works-grid reveal"><div className="work"><Image src="/images/work-1.jpg" alt="Покрашенная металлическая конструкция" width={900} height={900}/><span className="work__label">Металлоконструкции</span></div><div className="work"><Image src="/images/work-2.jpg" alt="Порошковая покраска диска" width={700} height={500}/><span className="work__label">Автомобильные диски</span></div><div className="work"><Image src="/images/work-3.jpg" alt="Покрашенное металлическое изделие" width={700} height={500}/><span className="work__label">Серийная партия</span></div></div></div>
      </section>

      <section className="section section--white" id="faq"><div className="container faq"><div className="section__head section__head--with-action reveal"><div><span className="eyebrow">ВОПРОСЫ И ОТВЕТЫ</span><h2 className="faq__title"><span>Всё важное</span><span>до старта работ</span></h2></div><Link className="link-arrow" href="/info/faq">Все 13 вопросов <ArrowUpRight size={17}/></Link></div>{faqs.map((item)=><details className="reveal" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
      <CtaBand />
    </>
  );
}
