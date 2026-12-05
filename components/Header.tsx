"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ctaHref, visibleNavLinks } from "@/lib/nav";

export default function Header({ showWork }: { showWork: boolean }) {
  const navLinks = visibleNavLinks(showWork);
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-brand-navy text-white">
      <div className="mx-auto flex h-[68px] w-full max-w-[1180px] items-center justify-between px-5 md:h-[84px] md:px-8">
        <Link
          href="/"
          aria-label="AMIR TRAU"
          className="flex items-center rounded focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => setOpen(false)}
        >
          {/* The SVG has built-in padding: 54px/72px renders the mark at 30px/40px tall. */}
          <Image
            src="/brand/logo-horizontal-no-tagline-for-dark-bg.svg"
            alt="AMIR TRAU"
            width={661}
            height={184}
            priority
            unoptimized
            className="h-[54px] w-auto md:h-[72px]"
          />
        </Link>

        <nav className="hidden items-center gap-[30px] text-base md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.href === ctaHref
                  ? "border-b-2 border-brand-orange pb-0.5"
                  : "opacity-85 transition-opacity hover:opacity-100"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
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
              className={`py-3 text-lg ${link.href === ctaHref ? "text-white" : "text-white/85"}`}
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
