"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { visibleNavLinks } from "@/lib/nav";

export default function Header({ showWork }: { showWork: boolean }) {
  const pathname = usePathname();
  const navLinks = visibleNavLinks(showWork);
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-white/10 bg-brand-ink text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          {/* Mobile: no tagline (unreadable at this size). Desktop: full logo with tagline. */}
          <Image
            src="/brand/logo-horizontal-no-tagline-for-dark-bg.svg"
            alt="AMIR TRAU"
            width={661}
            height={184}
            priority
            unoptimized
            className="h-14 w-auto md:hidden"
          />
          <Image
            src="/brand/logo-horizontal-for-dark-bg.svg"
            alt="AMIR TRAU"
            width={661}
            height={184}
            priority
            unoptimized
            className="hidden h-24 w-auto md:block"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-lime ${
                  active ? "text-brand-lime" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="פתיחת תפריט"
          aria-expanded={open}
        >
          <span className="sr-only">תפריט</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
          </div>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-brand-ink px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-white/5 hover:text-brand-lime"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
