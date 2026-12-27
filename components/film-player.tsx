"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { FilmChapter } from "@/lib/site-data";

// iOS умеет разворачивать во весь экран только сам <video>, без стандартного Fullscreen API
type LegacyFullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const IDLE_MS = 2600;
const SEEK_STEP = 5;

function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function FilmPlayer({ src, poster, title, label, duration, chapters }: { src: string; poster: string; title: string; label: string; duration: number; chapters: FilmChapter[] }) {
  const filmRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playback = useRef({ inView: false, userPaused: false, userStarted: false });
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(true);
  const [time, setTime] = useState(0);
  const [total, setTotal] = useState(duration);
  const [buffered, setBuffered] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [active, setActive] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;

    // Звук выключен по умолчанию — только так браузеры разрешают автозапуск
    video.muted = true;
    const autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sync = () => {
      const state = playback.current;
      const visible = state.inView || document.fullscreenElement !== null;
      const shouldPlay = visible && !document.hidden && !state.userPaused && (autoplay || state.userStarted);
      if (shouldPlay) video.play().catch(() => {});
      else video.pause();
    };

    // Тяжёлый файл не запрашивается, пока фильм не покажется на экране
    const visibility = new IntersectionObserver(
      ([entry]) => {
        playback.current.inView = entry.isIntersecting;
        if (entry.isIntersecting && !video.getAttribute("src")) {
          video.src = src;
          video.load();
        }
        sync();
      },
      { threshold: 0.25 },
    );
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement !== null);

    visibility.observe(video);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    setCanFullscreen(Boolean(document.fullscreenEnabled) || typeof (video as LegacyFullscreenVideo).webkitEnterFullscreen === "function");

    return () => {
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      video.pause();
    };
  }, [src]);

  // Панель управления гаснет после IDLE_MS бездействия во время воспроизведения
  const wake = () => {
    setActive(true);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      const video = videoRef.current;
      if (video && !video.paused) setActive(false);
    }, IDLE_MS);
  };

  const sleep = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = null;
    setActive(false);
  };

  useEffect(() => () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    playback.current.userStarted = true;
    playback.current.userPaused = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const film = filmRef.current;
    const video = videoRef.current as LegacyFullscreenVideo | null;
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }
    // Полный экран — это намерение смотреть: снимаем паузу, поставленную вручную
    playback.current.userPaused = false;
    playback.current.userStarted = true;
    if (document.fullscreenEnabled && film?.requestFullscreen) film.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
    video?.play().catch(() => {});
  };

  const readBuffered = (video: HTMLVideoElement) => {
    const ranges = video.buffered;
    setBuffered(ranges.length ? ranges.end(ranges.length - 1) : 0);
  };

  const seekTo = (seconds: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.min(video.duration - 0.05, Math.max(0, seconds));
    setTime(video.currentTime);
  };

  const ratioFromPointer = (event: ReactPointerEvent<HTMLElement>, bar: HTMLDivElement) => {
    const rect = bar.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  };

  // Первое движение по спящей панели будит её, но полоса это событие уже не получает —
  // показываем подсказку сразу, если курсор оказался на полосе
  const handleWake = (event: ReactPointerEvent<HTMLDivElement>) => {
    wake();
    const bar = barRef.current;
    if (active || !bar || event.type !== "pointermove") return;
    const rect = bar.getBoundingClientRect();
    if (event.clientY >= rect.top && event.clientY <= rect.bottom) setHover(ratioFromPointer(event, bar));
  };

  const hoverChapter = hover === null ? null : [...chapters].reverse().find((chapter) => chapter.time <= hover * total) ?? null;

  if (failed) {
    return (
      <div className="film">
        <Image src={poster} alt={title} width={1280} height={720} sizes="(max-width: 780px) calc(100vw - 32px), min(1240px, calc(100vw - 48px))" />
      </div>
    );
  }

  return (
    <div
      className={`film ${playing && !active ? "film--idle" : "film--active"}`}
      ref={filmRef}
      onPointerMove={handleWake}
      onPointerDown={wake}
      onKeyDown={wake}
      onFocus={wake}
      onPointerLeave={(event) => {
        // Касание не «уходит» с элемента — для него панель гаснет только по таймеру
        if (event.pointerType !== "touch" && !videoRef.current?.paused) sleep();
      }}
    >
      <video
        ref={videoRef}
        className="film__video"
        muted
        playsInline
        preload="none"
        aria-label={title}
        title="Клик — пауза, двойной клик — на весь экран"
        onClick={togglePlay}
        onDoubleClick={toggleFullscreen}
        onPlaying={() => setStarted(true)}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setActive(true);
          if (idleTimer.current) clearTimeout(idleTimer.current);
        }}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setTotal(event.currentTarget.duration || duration)}
        onProgress={(event) => readBuffered(event.currentTarget)}
        onError={() => setFailed(true)}
      >
        Ваш браузер не поддерживает воспроизведение видео.
      </video>
      {/* Заставка — ленивая картинка поверх кадра, пока фильм не начал показывать кадры */}
      {started ? null : (
        <Image className="film__poster" src={poster} alt="" fill sizes="(max-width: 780px) calc(100vw - 32px), min(1240px, calc(100vw - 48px))" />
      )}
      <span className="film__chip">{label}<span className="film__chip-time">{formatTime(duration)}</span></span>
      {playing ? null : (
        <button type="button" className="film__start" onClick={togglePlay}>
          <Play size={24} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          Смотреть фильм
        </button>
      )}
      <div className="film__ui">
        <div
          className="film__bar"
          ref={barRef}
          role="slider"
          tabIndex={0}
          aria-label="Перемотка фильма"
          aria-valuemin={0}
          aria-valuemax={Math.round(total)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${formatTime(time)} из ${formatTime(total)}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragging(true);
            const ratio = ratioFromPointer(event, event.currentTarget);
            setHover(ratio);
            seekTo(ratio * total);
          }}
          onPointerMove={(event) => {
            const ratio = ratioFromPointer(event, event.currentTarget);
            setHover(ratio);
            if (dragging) seekTo(ratio * total);
          }}
          onPointerUp={(event) => {
            setDragging(false);
            if (event.pointerType === "touch") setHover(null);
          }}
          onPointerCancel={() => setDragging(false)}
          onPointerLeave={() => {
            if (!dragging) setHover(null);
          }}
          onKeyDown={(event: ReactKeyboardEvent<HTMLDivElement>) => {
            const current = videoRef.current?.currentTime ?? 0;
            const keys: Record<string, () => void> = {
              ArrowLeft: () => seekTo(current - SEEK_STEP),
              ArrowRight: () => seekTo(current + SEEK_STEP),
              Home: () => seekTo(0),
              End: () => seekTo((videoRef.current?.duration ?? total) - 0.05),
            };
            if (!keys[event.key]) return;
            event.preventDefault();
            keys[event.key]();
          }}
        >
          <span className="film__track" />
          <span className="film__buffered" style={{ width: `${(buffered / total) * 100}%` }} />
          <span className="film__played" style={{ width: `${(time / total) * 100}%` }} />
          {chapters.filter((chapter) => chapter.time > 0).map((chapter) => (
            <span className="film__mark" key={chapter.time} style={{ left: `${(chapter.time / total) * 100}%` }} />
          ))}
          {hover === null ? null : (
            <span
              className={`film__tip ${hover < 0.12 ? "film__tip--start" : hover > 0.88 ? "film__tip--end" : ""}`}
              style={{ left: `${hover * 100}%` }}
            >
              {formatTime(hover * total)}
              {hoverChapter ? <small>{hoverChapter.title}</small> : null}
            </span>
          )}
        </div>
        <div className="film__controls">
          <button type="button" title={playing ? "Пауза" : "Смотреть"} onClick={togglePlay} aria-label={playing ? "Поставить фильм на паузу" : "Смотреть фильм"}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />}
          </button>
          <button type="button" title={muted ? "Включить звук" : "Выключить звук"} onClick={toggleMute} aria-pressed={!muted} aria-label={muted ? "Включить звук" : "Выключить звук"}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
          <span className="film__time">{formatTime(time)} / {formatTime(total)}</span>
          {canFullscreen ? (
            <button
              type="button"
              className="film__expand"
              title={fullscreen ? "Свернуть (Esc)" : "На весь экран"}
              aria-label={fullscreen ? "Выйти из полноэкранного режима" : "Показать фильм на весь экран"}
              onClick={toggleFullscreen}
            >
              {fullscreen ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
              <span>{fullscreen ? "Свернуть" : "На весь экран"}</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
