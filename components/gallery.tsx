"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { isBodyScrollLocked, lockBodyScrollAt, unlockBodyScroll } from "@/lib/body-scroll-lock";
import type { GalleryItem } from "@/lib/site-data";

function galleryGridClass(itemCount: number) {
  return ["gallery-grid", "gallery-grid--labeled", itemCount <= 2 ? "gallery-grid--sparse" : ""]
    .filter(Boolean)
    .join(" ");
}

function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: (trigger: HTMLButtonElement) => void }) {
  return (
    <figure className="gallery-card reveal">
      <button
        type="button"
        className="gallery-card__trigger"
        aria-label={`Открыть фото: ${item.alt}`}
        onClick={(event) => {
          event.preventDefault();
          onOpen(event.currentTarget);
        }}
      >
        <div className="gallery-card__media">
          <Image
            className="gallery-card__image"
            src={item.src}
            alt={item.alt}
            width={900}
            height={650}
            sizes="(max-width: 780px) calc(100vw - 20px), (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </button>
      <figcaption>
        <span>{item.category}</span>
        {item.serviceSlug ? (
          <Link href={`/uslugi/${item.serviceSlug}`} onClick={(event) => event.stopPropagation()}>
            Услуга
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}

function useGalleryLightbox() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    const scrollY = window.scrollY;
    lockBodyScrollAt(scrollY);
    triggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    unlockBodyScroll();
    setLightboxIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    return () => {
      if (isBodyScrollLocked()) {
        unlockBodyScroll();
      }
    };
  }, []);

  return { lightboxIndex, openLightbox, closeLightbox, setLightboxIndex };
}

function GalleryWithLightbox({ items }: { items: GalleryItem[] }) {
  const { lightboxIndex, openLightbox, closeLightbox, setLightboxIndex } = useGalleryLightbox();

  return (
    <>
      <div className={galleryGridClass(items.length)}>
        {items.map((item, index) => (
          <GalleryCard
            key={item.src}
            item={item}
            onOpen={(trigger) => openLightbox(index, trigger)}
          />
        ))}
      </div>
      {lightboxIndex !== null ? (
        <GalleryLightbox
          items={items}
          index={lightboxIndex}
          onClose={closeLightbox}
          onChange={setLightboxIndex}
        />
      ) : null}
    </>
  );
}

export function WorksGallery({ items, categories }: { items: GalleryItem[]; categories: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const filtered = useMemo(
    () => (active ? items.filter((item) => item.category === active) : items),
    [active, items],
  );

  return (
    <>
      <div className="gallery-filters reveal" role="group" aria-label="Фильтр по категориям">
        <button type="button" className={active === null ? "is-active" : ""} onClick={() => setActive(null)}>
          Все
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={active === category ? "is-active" : ""}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <FilteredGallery items={filtered} filterKey={active ?? "all"} />
    </>
  );
}

function FilteredGallery({ items, filterKey }: { items: GalleryItem[]; filterKey: string }) {
  const { lightboxIndex, openLightbox, closeLightbox, setLightboxIndex } = useGalleryLightbox();

  useEffect(() => {
    unlockBodyScroll();
    setLightboxIndex(null);
  }, [filterKey, setLightboxIndex]);

  return (
    <>
      <div className={galleryGridClass(items.length)}>
        {items.map((item, index) => (
          <GalleryCard
            key={item.src}
            item={item}
            onOpen={(trigger) => openLightbox(index, trigger)}
          />
        ))}
      </div>
      {lightboxIndex !== null ? (
        <GalleryLightbox
          items={items}
          index={lightboxIndex}
          onClose={closeLightbox}
          onChange={setLightboxIndex}
        />
      ) : null}
    </>
  );
}

export function ProductionGallery({ items }: { items: GalleryItem[] }) {
  return <GalleryWithLightbox items={items} />;
}
