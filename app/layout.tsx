import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const pulseOsUrl = process.env.NEXT_PUBLIC_PULSEOS_URL;
// PulseOS site key for amirtrau.co.il (public identifier, not a secret — safe to embed in the tracker snippet).
const PULSEOS_SITE_KEY = "e2ab0420706c6f25f49b8decc2940b3f";

const heebo = localFont({
  src: "./fonts/Heebo-VariableFont_wght.ttf",
  variable: "--font-heebo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amirtrau.co.il"),
  title: {
    default: "AMIR TRAU | בניית אתרים, שיווק דיגיטלי ומיתוג",
    template: "%s | AMIR TRAU",
  },
  description:
    "סטודיו לשיווק דיגיטלי ובניית אתרים לעסקים קטנים ובינוניים. אתרים, דפי נחיתה, מיתוג ושיווק דיגיטלי תחת קורת גג אחת.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "AMIR TRAU",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "אמיר טראו — סטודיו לבניית אתרים, שיווק דיגיטלי ומיתוג",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full`}>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {pulseOsUrl && (
        <Script
          src={`${pulseOsUrl}/tracker.js`}
          data-site={PULSEOS_SITE_KEY}
          strategy="afterInteractive"
        />
      )}
      <body className="min-h-full flex flex-col font-sans text-brand-ink bg-background antialiased">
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <WhatsAppFloatButton />
      </body>
    </html>
  );
}
