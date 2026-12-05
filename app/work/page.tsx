import type { Metadata } from "next";
import Container from "@/components/Container";
import Button from "@/components/Button";
import WorkGallery from "@/components/WorkGallery";
import { getWorkImages } from "@/lib/work";

const title = "עבודות";
const description =
  "גרפיקות למועדוני ספורט: יום משחק, הרכבים, תוצאות, שחקן מצטיין ועוד. עבודות לדוגמה של אמיר טראו.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  // Replaces the home page's share card text; the image is the site's default one.
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "AMIR TRAU",
    url: "/work",
    title: `${title} | AMIR TRAU`,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "עבודות של אמיר טראו" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | AMIR TRAU`, description },
};

export default function WorkPage() {
  const workImages = getWorkImages();

  return (
    <>
      <section className="py-[72px] md:py-[110px]">
        <Container>
          <h1 className="font-heading text-[44px] leading-[1.05] md:text-[64px]">עבודות</h1>
          <p className="mt-3 text-lg text-brand-muted">מבחר גרפיקות ועיצובים לעולם הספורט</p>
          <p className="mt-1 text-sm text-brand-muted">עבודות קונספט לדוגמה</p>
          <WorkGallery images={workImages} />
        </Container>
      </section>

      <section className="bg-brand-navy py-[72px] text-white md:py-[100px]">
        <Container className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="font-heading max-w-[18ch] text-[34px] leading-[1.1] md:text-[48px]">
            רוצים גרפיקות כאלה לקבוצה שלכם?
          </h2>
          <Button href="/#contact" gtmEvent="work_contact_click" className="shrink-0">
            בואו נדבר
          </Button>
        </Container>
      </section>
    </>
  );
}
