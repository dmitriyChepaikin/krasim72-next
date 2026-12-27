import { Star } from "lucide-react";
import { reviews, reviewLinks, companyRating, type Review } from "@/lib/site-data";

export function ReviewStars({ rating = 5, label }: { rating?: number; label?: string }) {
  return (
    <span className="review-stars" role="img" aria-label={label ?? `Оценка ${rating} из 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={15} strokeWidth={1.6} fill={index < rating ? "currentColor" : "none"} aria-hidden="true" />
      ))}
    </span>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <blockquote className="review-card reveal">
      {review.rating ? <ReviewStars rating={review.rating} /> : null}
      <p>{review.text}</p>
      <footer>
        <strong>{review.author}</strong>
        {review.company ? <span>{review.company}</span> : null}
        {review.source ? (
          <span>
            {review.sourceHref ? <a href={review.sourceHref} target="_blank" rel="noopener noreferrer">{review.source}</a> : review.source}
            {review.date ? ` · ${review.date}` : ""}
          </span>
        ) : (
          <span>Благодарственное письмо</span>
        )}
      </footer>
    </blockquote>
  );
}

// Сводка по рейтингу: значение, звёзды и счётчики из карточки компании в Яндекс Картах
export function RatingSummary() {
  return (
    <div className="rating-summary">
      <strong>{companyRating.value}</strong>
      <div>
        <ReviewStars rating={5} label="Средняя оценка 4,4 из 5" />
        <span>
          {companyRating.ratingCount} оценок и {companyRating.reviewCount} отзывов в{" "}
          <a href={companyRating.href} target="_blank" rel="noopener noreferrer">{companyRating.source}</a>
        </span>
      </div>
    </div>
  );
}

// Куда перейти, чтобы оставить отзыв о компании
export function ReviewLinks({ className = "" }: { className?: string }) {
  return (
    <span className={`review-links ${className}`}>
      {reviewLinks.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          Оставить отзыв в {link.label}
        </a>
      ))}
    </span>
  );
}

export const letters = reviews.filter((review) => !review.source);
export const geoReviews = reviews.filter((review) => review.source);
