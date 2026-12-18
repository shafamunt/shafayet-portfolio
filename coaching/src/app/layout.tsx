import type { Metadata, Viewport } from "next";

import { coaching } from "@/lib/content";

import "./globals.css";

export const metadata: Metadata = {
  title: coaching.documentTitle,
  description: coaching.description,
  authors: [{ name: coaching.name }],
  openGraph: {
    title: coaching.documentTitle,
    description: coaching.description,
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
