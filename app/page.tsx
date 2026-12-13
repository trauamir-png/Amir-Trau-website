import Image from "next/image";
import Container from "@/components/Container";
import Button from "@/components/Button";
import ValueRow from "@/components/ValueRow";
import WorkGallery from "@/components/WorkGallery";
import ContactForm from "@/components/ContactForm";
import TrackedLink from "@/components/TrackedLink";
import { serviceTracks, processSteps } from "@/lib/data/services";
import { contactInfo } from "@/lib/nav";
import { getWorkImages, HOME_WORK_COUNT } from "@/lib/work";

export default function HomePage() {
  const workImages = getWorkImages();
  const showWork = workImages.length > 0;

  return (
    <>
      {/* 1. פתיח: פוסטר עם פס כתום אלכסוני מאחורי התמונה */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <Container className="grid md:min-h-[640px] md:grid-cols-[1.05fr_0.95fr] md:items-end">
          <div className="pt-11 pb-[34px] md:self-center md:pt-[72px] md:pb-[88px]">
            <h1 className="font-heading max-w-[9.5ch] text-[54px] leading-[0.98] md:text-[88px]">
              שיווק, מדיה וגרפיקה לעולם הספורט
            </h1>
            <p className="mt-[18px] mb-[26px] max-w-[30ch] text-lg text-brand-mist md:mt-7 md:mb-9 md:text-xl">
              לאנשי מקצוע שרוצים לבנות שם, ולמועדונים שרוצים להיראות מקצועיים בכל משחק.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Button
                href="#pros"
                audience="pro"
                gtmEvent="hero_pro_click"
                className="basis-full md:basis-auto"
              >
                אני איש מקצוע
              </Button>
              <Button
                href="#clubs"
                audience="club"
                variant="secondary"
                gtmEvent="hero_club_click"
                className="basis-full md:basis-auto"
              >
                אני מועדון או קבוצה
              </Button>
            </div>
          </div>

          <div className="relative -mx-5 min-h-[420px] overflow-hidden md:mx-0 md:h-full md:min-h-[600px] md:overflow-visible">
            <div
              aria-hidden
              className="hero-stripe-thin absolute bottom-0 left-[calc(50%+80px)] h-full w-[30px] bg-brand-orange opacity-35 md:left-[calc(50%+104px)] md:h-[118%] md:w-[46px]"
            />
            <div
              aria-hidden
              className="hero-stripe absolute bottom-0 left-1/2 h-full w-[190px] bg-brand-orange md:h-[118%] md:w-[300px]"
            />
            <Image
              src="/amir-trau-hero.png"
              alt="אמיר טראו"
              width={896}
              height={1152}
              priority
              sizes="(min-width: 768px) 480px, 330px"
              className="hero-photo absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2"
            />
          </div>
        </Container>
      </section>

      {/* 2. רצועת ערכים */}
      <section className="border-t border-white/15 bg-brand-navy text-white">
        <Container>
          <ValueRow />
        </Container>
      </section>

      {/* 3. שירותים: שתי רשימות */}
      <section id="services" className="py-[72px] md:pt-[110px] md:pb-[100px]">
        <Container className="grid gap-14 md:grid-cols-2 md:gap-[72px]">
          {serviceTracks.map((track) => (
            <div key={track.id} id={track.id}>
              <header className="mb-3 border-t-8 border-brand-navy pt-[22px]">
                <h2 className="font-heading text-[36px] leading-[1.05] md:text-[44px]">{track.title}</h2>
                <p className="mt-2 text-brand-muted">{track.subtitle}</p>
              </header>
              <ul>
                {track.services.map((service) => (
                  <li key={service.title} className="border-b border-brand-line py-5">
                    <h3 className="text-xl leading-[1.3] font-semibold">{service.title}</h3>
                    <p className="mt-1 max-w-[46ch] text-brand-muted">{service.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* 4. דוגמאות עבודה: שש הראשונות, והשאר בעמוד /work */}
      {showWork && (
        <section id="work" className="border-t border-brand-line py-[72px] md:py-[110px]">
          <Container>
            <h2 className="font-heading text-[36px] md:text-[44px]">דוגמאות עבודה</h2>
            <p className="mt-2 text-brand-muted">מבחר גרפיקות ועיצובים לעולם הספורט</p>
            <p className="mt-1 text-sm text-brand-muted">עבודות קונספט לדוגמה</p>
            <WorkGallery images={workImages.slice(0, HOME_WORK_COUNT)} variant="preview" />
            <div className="mt-10 flex justify-center">
              <Button href="/work" variant="outline">
                לכל העבודות
              </Button>
            </div>
          </Container>
        </section>
      )}

      {/* 5. למה אני: המשפט הגדול הוא כותרת הסקשן */}
      <section id="why" className="bg-brand-concrete py-[72px] md:py-[110px]">
        <Container className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:items-end xl:gap-[72px]">
          <h2 className="font-heading max-w-[17ch] text-[34px] leading-[1.12] md:text-[50px]">
            אני חי את המגרשים מבפנים, ומביא אליהם רמה של מותגים גדולים.
          </h2>
          <p className="max-w-[48ch] text-lg text-brand-muted-strong">
            ספורט הוא לא תחום שלמדתי, הוא הדרך שבה גדלתי. שיחקתי כדורסל שנים, ביליתי את החיים במגרשים
            וביציעים, והיום אני עומד ליד הקווים כאבא לשוער. במקביל ניהלתי איקומרס ושיווק דיגיטלי במותגים
            כמו <span className="whitespace-nowrap">GANT ו-SABON</span>. את שני העולמות האלה אני מחבר
            בשבילכם: הבנה אמיתית של מה שקורה על המגרש, ורמה מקצועית של מותגים גדולים.
          </p>
        </Container>
      </section>

      {/* 6. איך זה עובד: צעדים על קו */}
      <section id="process" className="py-[72px] md:py-[110px]">
        <Container>
          <h2 className="font-heading mb-[34px] text-[36px] md:mb-[52px] md:text-[44px]">איך זה עובד</h2>
          <ol className="relative grid gap-[30px] before:absolute before:inset-y-0 before:right-[22px] before:w-0.5 before:bg-brand-navy md:grid-cols-4 md:gap-7 md:before:inset-x-0 md:before:top-[22px] md:before:bottom-auto md:before:h-0.5 md:before:w-auto">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative ps-[70px] md:ps-0">
                <span className="font-display absolute -top-1.5 right-0 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-brand-navy text-2xl text-white shadow-[0_0_0_8px_#fff] md:relative md:top-0 md:mb-5">
                  {i + 1}
                </span>
                <h3 className="mb-1.5 text-xl font-semibold">{step.title}</h3>
                <p className="text-brand-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7. בואו נדבר */}
      <section id="contact" className="bg-brand-navy py-[72px] text-white md:py-[110px]">
        <Container className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-[72px]">
          <div>
            <h2 className="font-heading text-[54px] leading-none md:text-[72px]">בואו נדבר</h2>
            <p className="mt-5 mb-[34px] max-w-[28ch] text-[19px] text-brand-mist">
              השאירו פרטים ואחזור אליכם אישית לשיחת היכרות קצרה.
            </p>

            <ul className="grid gap-3.5 text-lg">
              <li>
                <a
                  href={contactInfo.phoneHref}
                  dir="ltr"
                  className="font-display inline-block rounded-sm text-[26px] tracking-[1px] hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <TrackedLink
                  gtmEvent="whatsapp_click"
                  href={contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-sm hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5 shrink-0">
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.07L2 22l5.06-1.33C8.5 21.5 10.2 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm.02 18c-1.6 0-3.13-.43-4.46-1.24l-.32-.19-3.32.87.89-3.24-.21-.33A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.58 8-7.98 8zm4.4-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
                  </svg>
                  וואטסאפ
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  gtmEvent="email_click"
                  href={`mailto:${contactInfo.email}`}
                  className="rounded-sm hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {contactInfo.email}
                </TrackedLink>
              </li>
            </ul>
          </div>

          <div className="rounded bg-white p-6 text-brand-ink md:p-9">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
