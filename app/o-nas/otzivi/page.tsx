import { CtaBand } from "@/components/site";
import { PageHero } from "@/components/page-shell";
import { geoReviews, letters, RatingSummary, ReviewCard, ReviewLinks } from "@/components/reviews";
import { companyRating } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Отзывы клиентов",
  description: `Отзывы о порошковой покраске «Полимерные покрытия» в Тюмени: оценка ${companyRating.value} в Яндекс Картах, отзывы автолюбителей и благодарственные письма компаний-партнёров.`,
  path: "/o-nas/otzivi",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Компания", href: "/o-nas" }, { label: "Отзывы", href: "/o-nas/otzivi" }]}
        title={<>Наши клиенты<br />о нас</>}
        lead="Отзывы с Яндекс Карт и благодарственные письма постоянных партнёров - с оценками, датами и ссылками на первоисточник."
      >
        <div className="reviews-meta reviews-meta--hero reveal">
          <RatingSummary />
          <ReviewLinks />
        </div>
      </PageHero>
      <section className="section section--white">
        <div className="container">
          <div className="section__head reveal">
            <div>
              <span className="eyebrow">ЯНДЕКС КАРТЫ</span>
              <h2>Отзывы клиентов</h2>
            </div>
            <p>Публичные отзывы из карточки компании в Яндекс Картах. Каждый можно проверить по ссылке на первоисточник.</p>
          </div>
          <div className="review-grid">
            {geoReviews.map((review) => <ReviewCard review={review} key={`${review.author}-${review.text.slice(0, 24)}`} />)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section__head reveal">
            <div>
              <span className="eyebrow">ПАРТНЁРЫ</span>
              <h2>Благодарственные письма</h2>
            </div>
            <p>Компании, с которыми работаем годами: фасадные системы, производители конструкций.</p>
          </div>
          <div className="review-grid">
            {letters.map((review) => <ReviewCard review={review} key={`${review.author}-${review.text.slice(0, 24)}`} />)}
          </div>
          <p className="info-footnote reveal">Сотрудничаем с нами? Расскажите о своём опыте: <ReviewLinks />.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
