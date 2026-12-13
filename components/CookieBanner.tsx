"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "cookie-consent";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return "ssr";
}

function setConsent(value: "accepted" | "declined") {
  localStorage.setItem(STORAGE_KEY, value);
  listeners.forEach((listener) => listener());
}

export function useCookieConsent() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export default function CookieBanner() {
  const consent = useCookieConsent();

  if (consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="הודעת עוגיות"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-brand-navy px-5 py-5 md:px-8 shadow-[0_-4px_20px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center gap-4 md:flex-row md:justify-between">
        <p className="text-sm text-brand-mist">
          האתר משתמש בקבצי עוגיות (cookies) כדי לשפר את חוויית הגלישה ולנתח
          שימוש באתר. לפרטים נוספים ראו את{" "}
          <Link href="/privacy" className="rounded-sm font-semibold text-white underline-offset-2 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">
            מדיניות הפרטיות
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => setConsent("declined")}
            className="rounded px-5 py-2 text-sm font-semibold text-white shadow-[inset_0_0_0_2px_rgba(255,255,255,0.55)] hover:shadow-[inset_0_0_0_2px_#fff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            דוחה
          </button>
          <button
            type="button"
            onClick={() => setConsent("accepted")}
            className="rounded bg-brand-orange px-5 py-2 text-sm font-semibold text-brand-ink hover:bg-[#ff7240] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            מסכים
          </button>
        </div>
      </div>
    </div>
  );
}
