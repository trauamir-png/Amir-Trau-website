"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ctaHref, visibleNavLinks } from "@/lib/nav";

export default function Header({ showWork }: { showWork: boolean }) {
  const navLinks = visibleNavLinks(showWork);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Esc closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="bg-brand-navy text-white">
      <div className="mx-auto flex h-[92px] w-full max-w-[1180px] items-center justify-between px-5 md:h-[104px] md:px-8">
        <Link
          href="/"
          aria-label="AMIR TRAU"
          className="flex items-center rounded focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/logo-horizontal-web-for-dark-bg.svg"
            alt="AMIR TRAU"
            width={675}
            height={166}
            priority
            unoptimized
            className="h-16 w-auto md:h-20"
          />
        </Link>

        <nav className="hidden items-center gap-[30px] text-base md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.href === ctaHref
                  ? "border-b-2 border-brand-orange pb-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                  : "opacity-85 transition-opacity hover:opacity-100 focus-visible:opacity-100 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="relative h-11 w-11 rounded-full shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.4)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span aria-hidden className="absolute inset-x-3 top-[17px] h-0.5 bg-white" />
          <span aria-hidden className="absolute inset-x-3 top-[25px] h-0.5 bg-white" />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="flex flex-col border-t border-white/15 bg-brand-navy px-5 py-3 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-sm py-3 text-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white ${link.href === ctaHref ? "text-white" : "text-white/85"}`}
              onClick={() => setOpen(false)}
            >
              <span className={link.href === ctaHref ? "border-b-2 border-brand-orange pb-0.5" : ""}>
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
