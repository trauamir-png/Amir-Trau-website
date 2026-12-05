"use client";

import Link from "next/link";
import { sendGTMEvent } from "@next/third-parties/google";
import { AUDIENCE_EVENT, type Audience } from "@/lib/nav";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  gtmEvent?: string;
  /** Preselects this option in the contact form's "מי אתם?" field. */
  audience?: Audience;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  gtmEvent,
  audience,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";
  // Both variants are built for dark (Ink) backgrounds.
  const variants = {
    primary: "bg-brand-lime text-brand-ink hover:bg-white",
    secondary: "border border-white/30 text-white hover:border-brand-lime hover:text-brand-lime",
  };
  const styles = variants[variant];

  function handleClick() {
    if (gtmEvent) sendGTMEvent({ event: gtmEvent });
    if (audience) window.dispatchEvent(new CustomEvent(AUDIENCE_EVENT, { detail: audience }));
  }

  return (
    <Link
      href={href}
      className={`${base} ${styles} ${className}`}
      onClick={gtmEvent || audience ? handleClick : undefined}
    >
      {children}
    </Link>
  );
}
