import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";

import { coaching } from "@/lib/content";

import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-outfit",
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
    siteName: coaching.brand,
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
  themeColor: "#050c17",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
