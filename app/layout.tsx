import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SvgDefs } from "@/components/ui/Marks";
import { Atmosphere } from "@/components/atmosphere/Atmosphere";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cyclewake.app";
const TITLE = "Cyclewake — Sleep-Cycle Smart Alarm";
const DESCRIPTION =
  "Cyclewake times your alarm to the end of a ~90-minute sleep cycle, so you wake up refreshed, not groggy. No account, no ads, works fully offline — 100% on your device.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Cyclewake",
  keywords: [
    "sleep cycle alarm",
    "smart alarm",
    "wake up refreshed",
    "90 minute sleep cycles",
    "sleep debt",
    "offline alarm",
    "privacy alarm",
    "Android alarm app",
  ],
  authors: [{ name: "Cyclewake" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Cyclewake",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  category: "health",
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* Without JS, IntersectionObserver never fires — reveal everything. */}
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <SvgDefs />
        <Atmosphere />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
