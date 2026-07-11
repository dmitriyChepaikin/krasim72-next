"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/site-data";

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SWIPE_THRESHOLD = 48;

type GalleryLightboxProps = {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function GalleryLightbox({ items, index, onClose, onChange }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const item = items[index];

  const goPrev = useCallback(() => {
    if (items.length < 2) return;
    onChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onChange]);

  const goNext = useCallback(() => {
    if (items.length < 2) return;
    onChange((index + 1) % items.length);
  }, [index, items.length, onChange]);

  useEffect(() => {
    if (!items.length) {
      onClose();
      return;
    }

    if (index >= items.length) {
      onChange(Math.max(0, items.length - 1));
    }
  }, [index, items.length, onChange, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !item) return;

    const closeButton = dialog.querySelector<HTMLButtonElement>(".gallery-lightbox__close");
    if (!dialog.dataset.focused) {
      closeButton?.focus({ preventScroll: true });
      dialog.dataset.focused = "true";
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goNext, goPrev, item, onClose]);

  if (!item) return null;

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (items.length < 2) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    const deltaY = event.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX > 0) goPrev();
    else goNext();
  };

  const showNav = items.length > 1;

  return (
    <div
      ref={dialogRef}
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр фотографии"
    >
      <button
        type="button"
        className="gallery-lightbox__backdrop"
        aria-label="Закрыть просмотр"
        onClick={onClose}
      />
      <div className="gallery-lightbox__panel">
        <button type="button" className="gallery-lightbox__close" aria-label="Закрыть" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>

        <div className="gallery-lightbox__stage">
          {showNav ? (
            <>
              <button
                type="button"
                className="gallery-lightbox__nav gallery-lightbox__nav--overlay gallery-lightbox__nav--prev"
                aria-label="Предыдущее фото"
                onClick={goPrev}
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="gallery-lightbox__nav gallery-lightbox__nav--overlay gallery-lightbox__nav--next"
                aria-label="Следующее фото"
                onClick={goNext}
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </>
          ) : null}

          <div
            className="gallery-lightbox__media"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <Image
              className="gallery-lightbox__image"
              src={item.src}
              alt={item.alt}
              width={1200}
              height={900}
              sizes="100vw"
              priority
            />
          </div>
        </div>

        <div className="gallery-lightbox__meta">
          {showNav ? (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--bar gallery-lightbox__nav--prev"
              aria-label="Предыдущее фото"
              onClick={goPrev}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          ) : null}

          <figcaption className="gallery-lightbox__caption">
            <div className="gallery-lightbox__caption-text">
              <strong>{item.alt}</strong>
              <span>{item.category}</span>
            </div>
            <span className="gallery-lightbox__counter" aria-live="polite">
              {index + 1} / {items.length}
            </span>
          </figcaption>

          {showNav ? (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--bar gallery-lightbox__nav--next"
              aria-label="Следующее фото"
              onClick={goNext}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
