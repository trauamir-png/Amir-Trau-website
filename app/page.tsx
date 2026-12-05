import Image from "next/image";
import Container from "@/components/Container";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import ValueRow from "@/components/ValueRow";
import WorkGallery from "@/components/WorkGallery";
import ContactForm from "@/components/ContactForm";
import TrackedLink from "@/components/TrackedLink";
import { serviceTracks, processSteps } from "@/lib/data/services";
import { contactInfo } from "@/lib/nav";
import { getWorkImages } from "@/lib/work";

const stepAccents = ["bg-brand-yellow", "bg-brand-blue", "bg-brand-pink", "bg-brand-teal"];

export default function HomePage() {
  const workImages = getWorkImages();

  return (
    <>
      {/* 1. פתיח */}
      <section className="pt-16 pb-16">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-right">
            <h1 className="max-w-xl text-4xl font-extrabold leading-tight md:text-6xl">
              שיווק, מדיה וגרפיקה לעולם הספורט
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-muted md:text-xl">
              לאנשי מקצוע שרוצים לבנות שם, ולמועדונים שרוצים להיראות מקצועיים בכל משחק.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <Button href="#pros" audience="pro" gtmEvent="hero_pro_click">
                אני איש מקצוע
              </Button>
              <Button href="#clubs" audience="club" variant="secondary" gtmEvent="hero_club_click">
                אני מועדון או קבוצה
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl shadow-sm md:mx-0 md:max-w-none">
            <Image
              src="/amir-trau.jpg"
              alt="אמיר טראו"
              width={819}
              height={1024}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* 2. שורות ערך */}
      <section className="pb-20">
        <Container>
          <ValueRow />
        </Container>
      </section>

      {/* 3. שירותים: שני מסלולים */}
      <section id="services" className="scroll-mt-6">
        {serviceTracks.map((track) => (
          <div key={track.id} id={track.id} className="scroll-mt-6 py-16">
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-extrabold">{track.title}</h2>
                <p className="mt-4 text-brand-muted">{track.subtitle}</p>
              </div>
              <div
                className={`mt-12 grid gap-6 md:grid-cols-2 ${
                  track.services.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                }`}
              >
                {track.services.map((service, i) => (
                  <ServiceCard key={service.title} service={service} index={i} />
                ))}
              </div>
            </Container>
          </div>
        ))}
      </section>

      {/* 4. למה אני */}
      <section id="why" className="scroll-mt-6 py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-3xl bg-brand-surface px-8 py-14 text-center">
            <h2 className="text-3xl font-extrabold">למה אני</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-ink">
              אחרי שנים בניהול איקומרס ושיווק דיגיטלי במותגים כמו{" "}
              <span className="whitespace-nowrap">GANT ו-SABON</span>, אני מביא את
              אותה רמה מקצועית לעולם הספורט. אני גם חי את המגרשים מבפנים, כאבא לשוער, ולכן אני
              יודע מה שחקנים, מאמנים ומועדונים באמת צריכים.
            </p>
          </div>
        </Container>
      </section>

      {/* 5. דוגמאות עבודה: מוצג רק כשיש תמונות ב-public/images/work */}
      {workImages.length > 0 && (
        <section id="work" className="scroll-mt-6 py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold">דוגמאות עבודה</h2>
              <p className="mt-4 text-brand-muted">מבחר גרפיקות ועיצובים לעולם הספורט</p>
            </div>
            <WorkGallery images={workImages} />
          </Container>
        </section>
      )}

      {/* 6. איך זה עובד */}
      <section id="process" className="scroll-mt-6 py-20">
        <Container>
          <h2 className="text-center text-3xl font-extrabold">איך זה עובד</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-lg font-extrabold text-brand-ink ${stepAccents[i % stepAccents.length]}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7. יצירת קשר */}
      <section id="contact" className="scroll-mt-6 py-20">
        <Container className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold md:text-5xl">בואו נדבר</h2>
            <p className="mt-4 text-lg text-brand-muted">
              השאירו פרטים ואחזור אליכם אישית לשיחת היכרות קצרה.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-3 text-lg font-semibold hover:text-brand-teal"
              >
                📞 {contactInfo.phone}
              </a>
              <TrackedLink
                gtmEvent="whatsapp_click"
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg font-semibold hover:text-brand-teal"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-[#25D366]">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.07L2 22l5.06-1.33C8.5 21.5 10.2 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm.02 18c-1.6 0-3.13-.43-4.46-1.24l-.32-.19-3.32.87.89-3.24-.21-.33A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.58 8-7.98 8zm4.4-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
                </svg>
                וואטסאפ
              </TrackedLink>
              <TrackedLink
                gtmEvent="email_click"
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 text-lg font-semibold hover:text-brand-teal"
              >
                ✉️ {contactInfo.email}
              </TrackedLink>
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
