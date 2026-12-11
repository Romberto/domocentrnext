"use client";

import { useCallback, useEffect, useState, type TouchEvent } from "react";
import Image from "next/image";

type Props = { images: string[]; title: string };

export default function ProjectGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const count = images.length;
  const clamp = useCallback((i: number) => (i + count) % count, [count]);
  const next = useCallback(() => setActive((i) => clamp(i + 1)), [clamp]);
  const prev = useCallback(() => setActive((i) => clamp(i - 1)), [clamp]);

  useEffect(() => {
    if (!lightbox) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, next, prev]);

  function onTouchStart(e: TouchEvent<HTMLDivElement>) {
    setTouchStart(e.touches[0].clientX);
  }

  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (touchStart === null) return;
    const delta = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
    setTouchStart(null);
  }

  return (
    <>
      <div
        className="relative h-64 w-full cursor-zoom-in overflow-hidden rounded-[12px] sm:h-96 md:h-[520px]"
        onClick={() => setLightbox(true)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Image
          src={images[active]}
          alt={`${title} — фото ${active + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover"
        />
      </div>

      {count > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Показать фото ${i + 1}`}
              aria-current={i === active}
              className={`relative h-20 overflow-hidden rounded-[8px] border-2 transition-colors ${
                i === active ? "border-wood" : "border-transparent"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95"
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографий"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Закрыть"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-[8px] text-white transition-colors hover:bg-white/10"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Предыдущее фото"
            className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 sm:left-4"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Следующее фото"
            className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 sm:right-4"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div
            className="relative flex-1"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={images[active]}
              alt={`${title} — фото ${active + 1}`}
              fill
              sizes="100vw"
              className="object-contain p-4 sm:p-8"
            />
          </div>

          <div className="p-4 text-center text-sm text-white/70">
            {active + 1} / {count}
          </div>
        </div>
      )}
    </>
  );
}
