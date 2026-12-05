"use client";

import Link from "next/link";
import { sendGTMEvent } from "@next/third-parties/google";
import { AUDIENCE_EVENT, type Audience } from "@/lib/nav";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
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
    "inline-flex items-center justify-center gap-2.5 rounded px-[26px] py-[15px] text-[17px] font-semibold leading-tight transition-[background-color,box-shadow] focus-visible:outline-3 focus-visible:outline-offset-3";
  // primary and secondary are built for the navy background, outline for light ones.
  const variants = {
    primary: "bg-brand-orange text-brand-ink hover:bg-[#ff7240] focus-visible:outline-white",
    secondary:
      "text-white shadow-[inset_0_0_0_2px_rgba(255,255,255,0.55)] hover:shadow-[inset_0_0_0_2px_#fff] focus-visible:outline-white",
    outline:
      "text-brand-navy shadow-[inset_0_0_0_2px_rgba(20,35,75,0.55)] hover:shadow-[inset_0_0_0_2px_#14234b] focus-visible:outline-brand-navy",
  };

  function handleClick() {
    if (gtmEvent) sendGTMEvent({ event: gtmEvent });
    if (audience) window.dispatchEvent(new CustomEvent(AUDIENCE_EVENT, { detail: audience }));
  }

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={gtmEvent || audience ? handleClick : undefined}
    >
      {children}
    </Link>
  );
}
