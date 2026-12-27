"use client";

import { useEffect, useRef, useState } from "react";

// Гифка весит мегабайты, поэтому запрашивается, только когда блок подъезжает к экрану.
// До этого показан статичный кадр; скачанная гифка ставится целиком, чтобы не дёргаться на недокачанных кадрах.
export function StepClip({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const gif = new Image();
        gif.onload = () => setAnimated(true);
        gif.src = src;
      },
      { rootMargin: "600px" },
    );
    observer.observe(img);
    return () => observer.disconnect();
  }, [src]);

  return (
    <img ref={ref} className="step__clip" src={animated ? src : poster} alt={alt} width={256} height={144} loading="lazy" decoding="async" />
  );
}
