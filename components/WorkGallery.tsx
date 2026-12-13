"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { WorkImage } from "@/lib/work";

// Masonry: each layout fills its columns greedily (the next image goes to the shortest column),
// so the reading order stays row-like and the columns end at about the same height.
// The column count changes by breakpoint, so each count is its own layout; the hidden ones
// are display:none and their lazy images are never fetched.
// A layout may carry a fixed split (files per column, right to left), chosen as the most even
// one for the current graphics. If the files change, the greedy fill takes over.
type Layout = { cols: number; className: string; sizes: string; fixed?: string[][] };

const VARIANTS: Record<"full" | "preview", Layout[]> = {
  // /work: all graphics, 2/3/4 columns. Desktop columns end within 75px of each other at 1440px.
  full: [
    { cols: 2, className: "flex md:hidden", sizes: "50vw" },
    { cols: 3, className: "hidden md:flex lg:hidden", sizes: "33vw" },
    {
      cols: 4,
      className: "hidden lg:flex",
      sizes: "(min-width: 1180px) 270px, 25vw",
      fixed: [
        ["01-mvp.jpg", "05-thank-you.jpg", "09-derby-day.jpg"],
        ["02-player-of-the-match.jpg", "06-player-stats.jpg", "08-matchday-europe.jpg"],
        ["03-matchday-goalkeeper.jpg", "07-matchday-stadium.jpg", "12-matchday.jpg"],
        ["04-full-time.jpg", "10-starting-xi.jpg", "11-coach-announcement.jpg"],
      ],
    },
  ],
  // Home page: the first six, 2 columns on mobile and 3 from tablet up. The tall goalkeeper
  // graphic is paired with the shortest one; no split of these six ends closer.
  preview: [
    { cols: 2, className: "flex md:hidden", sizes: "50vw" },
    {
      cols: 3,
      className: "hidden md:flex",
      sizes: "(min-width: 1180px) 364px, 33vw",
      fixed: [
        ["01-mvp.jpg", "04-full-time.jpg"],
        ["02-player-of-the-match.jpg", "05-thank-you.jpg"],
        ["03-matchday-goalkeeper.jpg", "06-player-stats.jpg"],
      ],
    },
  ],
};

function toColumns(images: WorkImage[], layout: Layout) {
  if (layout.fixed) {
    const index = new Map(images.map((image, i) => [image.src.split("/").pop(), i]));
    const fixed = layout.fixed.map((column) => column.map((file) => index.get(file)));
    const used = fixed.flat();
    if (used.length === images.length && used.every((i) => i !== undefined)) {
      return fixed as number[][];
    }
  }
  const columns: number[][] = Array.from({ length: layout.cols }, () => []);
  const heights = new Array<number>(layout.cols).fill(0);
  images.forEach((image, i) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(i);
    heights[shortest] += image.height / image.width;
  });
  return columns;
}

export default function WorkGallery({
  images,
  variant = "full",
}: {
  images: WorkImage[];
  variant?: "full" | "preview";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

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
    // The dialog is rendered straight into <body>; everything else there becomes inert,
    // so keyboard and screen reader users stay inside the dialog until it closes.
    const dialog = dialogRef.current;
    const inerted = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== dialog && !el.inert,
    );
    inerted.forEach((el) => (el.inert = true));
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      // Keep Tab cycling between the dialog's buttons.
      if (e.key === "Tab" && dialog) {
        const buttons = Array.from(dialog.querySelectorAll<HTMLElement>("button"));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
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
      inerted.forEach((el) => (el.inert = false));
      trigger?.focus();
    };
  }, [isOpen, close, step]);

  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      {VARIANTS[variant].map((layout) => (
        <div key={layout.cols} className={`mt-12 gap-3 ${layout.className}`}>
          {toColumns(images, layout).map((column, c) => (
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

      {current &&
        createPortal(
          <div
            ref={dialogRef}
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
          </div>,
          document.body,
        )}
    </>
  );
}
