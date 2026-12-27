import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Work } from "@/lib/works";

// Карточка работы из портфолио: обложка, категория и название, ведёт на страницу кейса.
// Без директивы "use client" - используется и серверными страницами, и слайдером.
export function WorkCard({ work, sizes = "(max-width: 780px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw" }: { work: Work; sizes?: string }) {
  const cover = work.photos[0];
  return (
    <Link className="work-card reveal" href={`/photo/${work.slug}`}>
      <span className="work-card__media">
        <Image src={cover.src} alt={cover.alt} fill sizes={sizes} />
        {work.photos.length > 1 ? <span className="work-card__count">{work.photos.length} фото</span> : null}
      </span>
      <span className="work-card__body">
        <span className="work-card__category">{work.category}</span>
        <strong className="work-card__title">{work.title}</strong>
        <span className="work-card__summary">{work.summary}</span>
        <span className="work-card__more">Смотреть работу <ArrowUpRight size={16} aria-hidden="true" /></span>
      </span>
    </Link>
  );
}
