"use client";

import { useEffect, useRef, useState } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import { AUDIENCE_EVENT, type Audience } from "@/lib/nav";

type Status = "idle" | "sending" | "sent" | "error";

// The submitted value is the Hebrew label, so it reads clearly in the Formspree email.
const audienceOptions: Record<Audience, string> = {
  pro: "איש מקצוע בספורט",
  club: "מועדון או קבוצה",
};

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

declare global {
  interface Window {
    pulse?: { track: (eventName: string, properties?: Record<string, unknown>) => void };
  }
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [audience, setAudience] = useState("");
  const sentRef = useRef<HTMLParagraphElement>(null);

  // After a successful send the form is replaced by the message; move focus to it so it is read.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  // Hero buttons ("אני איש מקצוע" / "אני מועדון או קבוצה") preselect the matching option.
  useEffect(() => {
    function onSelect(e: Event) {
      const value = (e as CustomEvent<Audience>).detail;
      if (value in audienceOptions) setAudience(audienceOptions[value]);
    }
    window.addEventListener(AUDIENCE_EVENT, onSelect);
    return () => window.removeEventListener(AUDIENCE_EVENT, onSelect);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!FORMSPREE_ENDPOINT) {
      console.error("NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set — contact form cannot submit");
      setStatus("error");
      return;
    }

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      sendGTMEvent({ event: "form_submit", form_name: "contact" });
      window.pulse?.track("contact_form_submit");
      form.reset();
      setAudience("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="py-10 text-center">
        <p ref={sentRef} tabIndex={-1} className="font-heading text-2xl focus:outline-none">
          קיבלתי. אחזור אליכם בהקדם.
        </p>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="grid gap-[18px]">
        <p className="text-sm text-brand-muted">
          <span aria-hidden="true">*</span> שדה חובה
        </p>

        <div>
          <label htmlFor="name" className="mb-1.5 block text-[15px] font-semibold">
            שם מלא{" "}
            <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="w-full rounded-[3px] border-[1.5px] border-brand-field bg-white px-3.5 py-[13px] text-base text-brand-ink outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/25"
          />
        </div>

        <div className="grid gap-[18px] md:grid-cols-2 md:gap-4">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-[15px] font-semibold">
              טלפון{" "}
              <span aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              className="w-full rounded-[3px] border-[1.5px] border-brand-field bg-white px-3.5 py-[13px] text-base text-brand-ink outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/25"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[15px] font-semibold">
              אימייל
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-[3px] border-[1.5px] border-brand-field bg-white px-3.5 py-[13px] text-base text-brand-ink outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/25"
            />
          </div>
        </div>

        <div>
          <label htmlFor="audience" className="mb-1.5 block text-[15px] font-semibold">
            מי אתם?{" "}
            <span aria-hidden="true">*</span>
          </label>
          <select
            id="audience"
            name="audience"
            required
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full rounded-[3px] border-[1.5px] border-brand-field bg-white px-3.5 py-[13px] text-base text-brand-ink outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/25"
          >
            <option value="" disabled>
              בחרו אפשרות
            </option>
            {Object.values(audienceOptions).map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-[15px] font-semibold">
            ספרו קצת עליכם ומה אתם צריכים
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="min-h-[110px] w-full resize-y rounded-[3px] border-[1.5px] border-brand-field bg-white px-3.5 py-[13px] text-base text-brand-ink outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/25"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded bg-brand-orange p-[17px] text-lg font-semibold leading-tight text-brand-ink transition-colors hover:bg-[#ff7240] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-navy disabled:opacity-60"
        >
          {status === "sending" ? "שולח..." : "אמיר, תחזור אליי"}
        </button>
      </form>

      {/* Always in the page, so screen readers announce the error when it appears. */}
      <div role="alert">
        {status === "error" && (
          <p className="mt-[18px] text-sm text-brand-error">
            משהו השתבש בשליחה. אפשר ליצור קשר ישירות בטלפון או בוואטסאפ.
          </p>
        )}
      </div>
    </>
  );
}
