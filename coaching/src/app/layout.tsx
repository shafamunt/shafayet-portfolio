import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Sora } from "next/font/google";

import { coaching } from "@/lib/content";

import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${coaching.domainLabel}`),
  title: coaching.documentTitle,
  description: coaching.description,
  authors: [{ name: coaching.name }],
  openGraph: {
    title: coaching.documentTitle,
    description: coaching.description,
    type: "website",
    siteName: coaching.domainLabel,
  },
  twitter: {
    card: "summary_large_image",
    title: coaching.documentTitle,
    description: coaching.description,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#050308",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${sora.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
