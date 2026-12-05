"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WorkImage } from "@/lib/work";

// Masonry: each layout fills its columns greedily (the next image goes to the shortest column),
// so the reading order stays row-like and the columns end at about the same height.
// The column count changes by breakpoint, so each count is its own layout; the hidden ones
// are display:none and their lazy images are never fetched.
const LAYOUTS = [
  { cols: 2, className: "flex md:hidden", sizes: "50vw" },
  { cols: 3, className: "hidden md:flex lg:hidden", sizes: "33vw" },
  { cols: 4, className: "hidden lg:flex", sizes: "(min-width: 1180px) 270px, 25vw" },
];

function toColumns(images: WorkImage[], count: number) {
  const columns: number[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  images.forEach((image, i) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(i);
    heights[shortest] += image.height / image.width;
  });
  return columns;
}

export default function WorkGallery({ images }: { images: WorkImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = (i: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenIndex(i);
  };
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      // RTL: the left arrow moves forward.
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    }
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [isOpen, close, step]);

  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      {LAYOUTS.map((layout) => (
        <div key={layout.cols} className={`mt-12 gap-3 ${layout.className}`}>
          {toColumns(images, layout.cols).map((column, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-3">
              {column.map((i) => (
                <button
                  key={images[i].src}
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={`הגדלה: ${images[i].alt}`}
                  className="block overflow-hidden rounded bg-brand-ink/5 transition-opacity hover:opacity-90 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                >
                  <Image
                    src={images[i].src}
                    alt={images[i].alt}
                    width={images[i].width}
                    height={images[i].height}
                    loading="lazy"
                    sizes={layout.sizes}
                    className="block h-auto w-full"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      ))}

      {/*
        כרטיס E.Z Academy: מוסתר. כדי להפעיל, להחזיר אותו לגלריה.
        <div className="flex aspect-square flex-col items-center justify-center rounded bg-brand-navy p-6 text-center text-white">
          <span className="text-lg font-semibold md:text-xl">E.Z Academy – ניהול הדיגיטל של האקדמיה</span>
        </div>
      */}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <div className="relative h-full max-h-[90vh] w-full max-w-5xl">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-contain"
            />
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="סגירה"
            className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            ×
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="הקודם"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                ›
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="הבא"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                ‹
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
