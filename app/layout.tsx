import type { Metadata, Viewport } from "next";
import { Secular_One, IBM_Plex_Sans_Hebrew, Barlow_Condensed } from "next/font/google";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";
import { getWorkImages } from "@/lib/work";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const pulseOsUrl = process.env.NEXT_PUBLIC_PULSEOS_URL;
// PulseOS site key for amirtrau.co.il (public identifier, not a secret — safe to embed in the tracker snippet).
const PULSEOS_SITE_KEY = "e2ab0420706c6f25f49b8decc2940b3f";

const secular = Secular_One({
  subsets: ["hebrew", "latin"],
  weight: "400",
  variable: "--font-secular",
  display: "swap",
});

const plex = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["400", "600"],
  variable: "--font-plex",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14234B",
};

const siteTitle = "AMIR TRAU | שיווק, מדיה וגרפיקה לעולם הספורט";
const siteDescription =
  "שיווק דיגיטלי, ניהול סושיאל, מיתוג וגרפיקה לאנשי מקצוע בספורט ולמועדונים, מנוער ועד בוגרים.";

export const metadata: Metadata = {
  metadataBase: new URL("https://amirtrau.co.il"),
  title: {
    default: siteTitle,
    template: "%s | AMIR TRAU",
  },
  description: siteDescription,
  verification: { google: "POquWn9L2VW2IrFpyEsaP3XkDTNs55ezaQMNoZvUt7k" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "AMIR TRAU",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "אמיר טראו — שיווק, מדיה וגרפיקה לעולם הספורט",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showWork = getWorkImages().length > 0;

  return (
    <html lang="he" dir="rtl" className={`${secular.variable} ${plex.variable} ${barlow.variable} h-full`}>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {pulseOsUrl && (
        <Script
          src={`${pulseOsUrl}/tracker.js`}
          data-site={PULSEOS_SITE_KEY}
          strategy="afterInteractive"
        />
      )}
      <body className="min-h-full flex flex-col bg-white font-sans text-brand-ink antialiased">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <a
          href="#main"
          className="sr-only rounded bg-white font-semibold text-brand-navy focus:not-sr-only focus:px-4 focus:py-3 focus:fixed focus:top-3 focus:right-3 focus:z-[200] focus:outline-3 focus:outline-offset-2 focus:outline-brand-orange"
        >
          דלג לתוכן הראשי
        </a>
        <Header showWork={showWork} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <aside aria-label="וואטסאפ">
          <WhatsAppFloatButton />
        </aside>
      </body>
    </html>
  );
}
