"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { isBodyScrollLocked, lockBodyScrollAt, unlockBodyScroll } from "@/lib/body-scroll-lock";
import type { GalleryItem } from "@/lib/site-data";
import type { WorkPhoto } from "@/lib/works";

// Галерея кейса: крупное фото и лента миниатюр, клик открывает полноэкранный просмотр.
// Показанные кадры остаются смонтированными друг под другом: новый кадр проявляется
// поверх предыдущего, без серой заглушки на время загрузки.
export function WorkGallery({ photos, title }: { photos: WorkPhoto[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(() => new Set([0]));
  const [ready, setReady] = useState(() => new Set<number>());
  const [lightbox, setLightbox] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const current = photos[index] ?? photos[0];
  const items: GalleryItem[] = photos.map((photo) => ({ src: photo.src, alt: photo.alt, category: title }));

  const close = useCallback(() => {
    unlockBodyScroll();
    setLightbox(null);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => () => {
    if (isBodyScrollLocked()) unlockBodyScroll();
  }, []);

  // Первый кадр приходит из SSR и может загрузиться до гидрации - событие load не придёт
  useEffect(() => {
    setReady((prev) => {
      let next = prev;
      triggerRef.current?.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        const photoIndex = Number(img.dataset.index);
        if (img.complete && img.naturalWidth > 0 && !next.has(photoIndex)) {
          next = new Set(next);
          next.add(photoIndex);
        }
      });
      return next;
    });
  }, [shown]);

  const markReady = (photoIndex: number) => {
    setReady((prev) => (prev.has(photoIndex) ? prev : new Set(prev).add(photoIndex)));
  };

  const show = (next: number) => {
    setIndex(next);
    setShown((prev) => (prev.has(next) ? prev : new Set(prev).add(next)));
  };

  const open = () => {
    lockBodyScrollAt(window.scrollY);
    setLightbox(index);
  };

  if (!current) return null;

  return (
    <div className="work-gallery">
      <button
        type="button"
        className="work-gallery__main"
        ref={triggerRef}
        aria-label={`Открыть фото: ${current.alt}`}
        onClick={open}
      >
        {[...shown].sort((a, b) => a - b).map((photoIndex) => {
          const photo = photos[photoIndex];
          const active = photoIndex === index;
          return (
            <Image
              key={photo.src}
              data-index={photoIndex}
              className={`work-gallery__image${active ? " is-active" : ""}${ready.has(photoIndex) ? " is-ready" : ""}`}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
              priority={photoIndex === 0}
              onLoad={() => markReady(photoIndex)}
            />
          );
        })}
      </button>
      {photos.length > 1 ? (
        <div className="work-gallery__thumbs" role="tablist" aria-label="Фотографии работы">
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.src}
              type="button"
              role="tab"
              aria-selected={photoIndex === index}
              className={`work-gallery__thumb${photoIndex === index ? " is-active" : ""}`}
              onClick={() => show(photoIndex)}
            >
              <Image src={photo.src} alt="" fill sizes="112px" />
            </button>
          ))}
        </div>
      ) : null}
      {lightbox !== null ? (
        <GalleryLightbox items={items} index={lightbox} onClose={close} onChange={setLightbox} />
      ) : null}
    </div>
  );
}
