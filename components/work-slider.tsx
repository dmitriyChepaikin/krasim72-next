"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WorkCard } from "@/components/work-card";
import type { Work } from "@/lib/works";

const EDGE_TOLERANCE = 4;

// Горизонтальная лента работ с привязкой к карточкам: на телефоне листается свайпом,
// на десктопе - стрелками. Кнопки гаснут на краях ленты.
export function WorkSlider({ works }: { works: Work[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = () => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= EDGE_TOLERANCE);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - EDGE_TOLERANCE);
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const step = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const style = window.getComputedStyle(track);
    const gap = Number.parseFloat(style.columnGap || style.gap) || 0;
    track.scrollBy({ left: direction * ((card?.offsetWidth ?? track.clientWidth * 0.7) + gap), behavior: "smooth" });
  };

  return (
    <div className="work-slider reveal">
      <div className="work-slider__track" ref={trackRef} onScroll={sync}>
        {works.map((work) => <WorkCard work={work} key={work.slug} sizes="(max-width: 780px) 82vw, 420px" />)}
      </div>
      <div className="work-slider__nav">
        <button type="button" aria-label="Предыдущие работы" onClick={() => step(-1)} disabled={atStart}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Следующие работы" onClick={() => step(1)} disabled={atEnd}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
