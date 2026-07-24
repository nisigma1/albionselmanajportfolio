import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { metadataContent, portfolio } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(metadataContent.siteUrl),
  title: metadataContent.title,
  description: metadataContent.description,
  applicationName: `${portfolio.person.name} Portfolio`,
  authors: [{ name: portfolio.person.name }],
  creator: portfolio.person.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    title: metadataContent.title,
    description: metadataContent.description,
    firstName: "Albion",
    lastName: "Selmanaj",
    images: [
      {
        url: "/albion-selmanaj-portrait.webp",
        width: 900,
        height: 1200,
        alt: `Portrait of ${portfolio.person.name}`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: metadataContent.themeColor,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
