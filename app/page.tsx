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

export default function HomePage() {
  const workImages = getWorkImages();
  const showWork = workImages.length > 0;

  // Light sections alternate white / light gray. The order is computed so two of the
  // same color never meet when the work section is hidden.
  const lightSections = ["pros", "clubs", "why", ...(showWork ? ["work"] : []), "process", "contact"];
  const bg = (id: string) => (lightSections.indexOf(id) % 2 === 0 ? "bg-white" : "bg-brand-surface");

  return (
    <>
      {/* 1. פתיח + 2. שורות ערך: על רקע Ink */}
      <section className="bg-brand-ink pt-16 pb-16 text-white md:pb-20">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-right">
            <h1 className="max-w-xl text-4xl font-extrabold leading-tight md:text-6xl">
              שיווק, מדיה וגרפיקה <span className="text-brand-lime">לעולם הספורט</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-mist md:text-xl">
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

          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl md:mx-0 md:max-w-none">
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
        <Container className="mt-16 md:mt-20">
          <ValueRow />
        </Container>
      </section>

      {/* 3. שירותים: שני מסלולים */}
      <section id="services" className="scroll-mt-6">
        {serviceTracks.map((track) => (
          <div key={track.id} id={track.id} className={`scroll-mt-6 py-20 ${bg(track.id)}`}>
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-extrabold">{track.title}</h2>
                <p className="mt-4 text-brand-muted">{track.subtitle}</p>
              </div>
              {track.services.length === 4 ? (
                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {track.services.map((service) => (
                    <ServiceCard key={service.title} service={service} />
                  ))}
                </div>
              ) : (
                // Flex-wrap so an incomplete last row is centered.
                <div className="mt-12 flex flex-wrap justify-center gap-6">
                  {track.services.map((service) => (
                    <div
                      key={service.title}
                      className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                    >
                      <ServiceCard service={service} />
                    </div>
                  ))}
                </div>
              )}
            </Container>
          </div>
        ))}
      </section>

      {/* 4. למה אני */}
      <section id="why" className={`scroll-mt-6 py-20 ${bg("why")}`}>
        <Container>
          <div className="mx-auto max-w-3xl rounded-3xl border-t-4 border-brand-green bg-brand-surface px-8 py-14 text-center">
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
      {showWork && (
        <section id="work" className={`scroll-mt-6 py-20 ${bg("work")}`}>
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
      <section id="process" className={`scroll-mt-6 py-20 ${bg("process")}`}>
        <Container>
          <h2 className="text-center text-3xl font-extrabold">איך זה עובד</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-brand-ink/10 bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-ink font-display text-2xl text-brand-lime">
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
      <section id="contact" className={`scroll-mt-6 py-20 ${bg("contact")}`}>
        <Container className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold md:text-5xl">בואו נדבר</h2>
            <p className="mt-4 text-lg text-brand-muted">
              השאירו פרטים ואחזור אליכם אישית לשיחת היכרות קצרה.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-3 text-lg font-bold hover:text-brand-green-text"
              >
                📞 <span className="font-display text-xl tracking-wide">{contactInfo.phone}</span>
              </a>
              <TrackedLink
                gtmEvent="whatsapp_click"
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg font-bold hover:text-brand-green-text"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-[#25D366]">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.07L2 22l5.06-1.33C8.5 21.5 10.2 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm.02 18c-1.6 0-3.13-.43-4.46-1.24l-.32-.19-3.32.87.89-3.24-.21-.33A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.58 8-7.98 8zm4.4-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
                </svg>
                וואטסאפ
              </TrackedLink>
              <TrackedLink
                gtmEvent="email_click"
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 text-lg font-bold hover:text-brand-green-text"
              >
                ✉️ {contactInfo.email}
              </TrackedLink>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-ink/10 bg-white p-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
