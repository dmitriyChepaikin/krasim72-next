import type { Metadata } from "next";
import { CtaBand } from "@/components/site";
import { PageHero } from "@/components/page-shell";
import { reviews } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Отзывы клиентов",
  description: "Отзывы партнёров и клиентов о порошковой покраске «Полимерные покрытия» в Тюмени.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Компания", href: "/o-nas" }, { label: "Отзывы" }]}
        title={<>Наши клиенты<br />о нас</>}
        lead="Реальные отзывы постоянных партнёров и заказчиков."
      />
      <section className="section section--white">
        <div className="container review-grid">
          {reviews.map((review) => (
            <blockquote className="review-card reveal" key={`${review.author}-${review.text.slice(0, 24)}`}>
              <p>{review.text}</p>
              <footer><strong>{review.author}</strong>{review.company && <span>{review.company}</span>}</footer>
            </blockquote>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
