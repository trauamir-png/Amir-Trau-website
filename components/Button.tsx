"use client";

import Link from "next/link";
import { sendGTMEvent } from "@next/third-parties/google";
import { AUDIENCE_EVENT, type Audience } from "@/lib/nav";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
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
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-semibold transition-colors";
  const variants = {
    primary: "bg-brand-ink text-white hover:bg-brand-teal",
    secondary: "border border-brand-ink/20 text-brand-ink hover:border-brand-ink",
    light: "bg-white text-brand-ink hover:bg-brand-yellow",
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
