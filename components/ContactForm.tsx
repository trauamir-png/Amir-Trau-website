"use client";

import { useEffect, useState } from "react";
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
      <div className="rounded-2xl bg-brand-surface p-8 text-center">
        <p className="text-lg font-bold text-brand-ink">
          קיבלתי. אחזור אליכם בהקדם.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-brand-ink">
          שם מלא
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-xl border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-green-text focus:ring-2 focus:ring-brand-green-text/30"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-brand-ink">
            טלפון
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full rounded-xl border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-green-text focus:ring-2 focus:ring-brand-green-text/30"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-brand-ink">
            אימייל
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full rounded-xl border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-green-text focus:ring-2 focus:ring-brand-green-text/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="audience" className="mb-1 block text-sm font-medium text-brand-ink">
          מי אתם?
        </label>
        <select
          id="audience"
          name="audience"
          required
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="w-full rounded-xl border border-brand-ink/15 bg-white px-4 py-3 outline-none focus:border-brand-green-text focus:ring-2 focus:ring-brand-green-text/30"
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
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-brand-ink">
          ספרו קצת עליכם ומה אתם צריכים
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full rounded-xl border border-brand-ink/15 px-4 py-3 outline-none focus:border-brand-green-text focus:ring-2 focus:ring-brand-green-text/30"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-lime px-7 py-3 text-base font-bold text-brand-ink transition-colors hover:bg-brand-ink hover:text-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-text focus-visible:ring-offset-2 disabled:opacity-60"
      >
        {status === "sending" ? "שולח..." : "אמיר תחזור אלי"}
      </button>

      {status === "error" && (
        <p className="text-sm text-brand-error">
          משהו השתבש בשליחה. אפשר ליצור קשר ישירות בטלפון או בוואטסאפ.
        </p>
      )}
    </form>
  );
}
