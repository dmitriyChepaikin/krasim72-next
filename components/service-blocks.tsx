import Link from "next/link";
import { ArrowUpRight, CreditCard, MapPin, Package, Truck } from "lucide-react";
import { InfoBentoGrid } from "@/components/info-sections";
import { RatingSummary, ReviewCard, ReviewLinks } from "@/components/reviews";
import { WorkCard } from "@/components/work-card";
import { findRal } from "@/lib/ral-colors";
import { bestsellerRal, ralNames, type ServiceContent } from "@/lib/service-content";
import { deliveryOptions, reviewsForService } from "@/lib/site-data";
import { worksForService } from "@/lib/works";

// Блоки страниц услуг по SEO-аудиту. Работы и отзывы берутся из общих данных:
// добавили работу в портфолио или отзыв - они появятся на услуге автоматически.

export function ServiceWorks({ slug }: { slug: string }) {
  const works = worksForService(slug);
  if (!works.length) return null;
  return (
    <section className="section" id="works">
      <div className="container">
        <div className="section__head section__head--with-action reveal">
          <div>
            <span className="eyebrow">ПРИМЕРЫ РАБОТ</span>
            <h2>Наши работы</h2>
          </div>
          <Link className="link-arrow" href="/photo">Все работы <ArrowUpRight size={17} /></Link>
        </div>
        <div className="works-cards">
          {works.map((work) => <WorkCard work={work} key={work.slug} />)}
        </div>
      </div>
    </section>
  );
}

export function ServiceAdvantages({ items }: { items: ServiceContent["advantages"] }) {
  return (
    <section className="section section--white">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">НАШИ ПРЕИМУЩЕСТВА</span>
            <h2>Почему выбирают нас</h2>
          </div>
        </div>
        <ol className="benefit-grid">
          {items.map((item, index) => (
            <li className="benefit reveal" key={item.title}>
              <span className="benefit__num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServiceFaq({ items, ask = "Задайте вопрос технологу" }: { items: ServiceContent["faq"]; ask?: string }) {
  return (
    <section className="section section--white" id="faq">
      <div className="container faq">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">ВОПРОСЫ И ОТВЕТЫ</span>
            <h2>Частые вопросы</h2>
          </div>
        </div>
        {items.map((item) => (
          <details className="reveal" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        <p className="faq__more reveal">Не нашли ответ? <Link href="/kontakti#request">{ask}</Link> или посмотрите <Link href="/info/faq">общие вопросы</Link>.</p>
      </div>
    </section>
  );
}

// Мини-палитра: ходовые цвета услуги с пометкой «Популярный»
export function RalMini({ codes }: { codes: string[] }) {
  const swatches = codes.map((code) => ({ code, swatch: findRal(code) })).filter((item) => item.swatch);
  return (
    <section className="section section--sand">
      <div className="container">
        <div className="section__head section__head--with-action reveal">
          <div>
            <span className="eyebrow">ПАЛИТРА RAL</span>
            <h2>Популярные цвета</h2>
          </div>
          <Link className="link-arrow" href="/info/palitra">Вся палитра RAL <ArrowUpRight size={17} /></Link>
        </div>
        <ul className="ral-mini">
          {swatches.map(({ code, swatch }) => (
            <li className="ral-mini__item reveal" key={code}>
              <span className="ral-mini__chip" style={{ backgroundColor: swatch?.hex }}>
                {bestsellerRal.includes(code) ? <span className="ral-mini__badge">Популярный</span> : null}
              </span>
              <span className="ral-mini__code">{code}</span>
              {ralNames[code] ? <span className="ral-mini__name">{ralNames[code]}</span> : null}
            </li>
          ))}
        </ul>
        <p className="ral-mini__note reveal">Оттенки на экране могут отличаться от покрытия на металле. Для точного выбора - каталог RAL K-7 или физический образец: <Link href="/kontakti">запросить образец</Link>.</p>
      </div>
    </section>
  );
}

const deliveryIcons = [MapPin, Truck, Package, CreditCard];

export function ServiceDelivery() {
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">ДОСТАВКА И ОПЛАТА</span>
            <h2>Как получить заказ</h2>
          </div>
          <p>Доставим изделия к нам и обратно по Тюмени и области или отправим транспортной компанией.</p>
        </div>
        <InfoBentoGrid items={deliveryOptions.map((option, index) => ({
          icon: deliveryIcons[index] ?? Truck,
          title: option.title,
          text: option.text,
        }))} />
        <p className="info-footnote reveal">Заказ оплачивается полностью перед запуском в работу, без предоплаты. Подробности - в разделе <Link href="/info/dostavka">«Оплата и доставка»</Link>.</p>
      </div>
    </section>
  );
}

export function ServiceReviews({ slug }: { slug: string }) {
  const items = reviewsForService(slug);
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container">
        <div className="section__head section__head--with-action reveal">
          <div>
            <span className="eyebrow">ОТЗЫВЫ</span>
            <h2>Что говорят клиенты</h2>
          </div>
          <Link className="link-arrow" href="/o-nas/otzivi">Все отзывы <ArrowUpRight size={17} /></Link>
        </div>
        <div className="reviews-meta reveal">
          <RatingSummary />
          <ReviewLinks />
        </div>
        <div className="review-grid">
          {items.map((review) => <ReviewCard review={review} key={`${review.author}-${review.text.slice(0, 24)}`} />)}
        </div>
      </div>
    </section>
  );
}
