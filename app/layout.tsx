import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { metadataContent, portfolio } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: metadataContent.title,
  description: metadataContent.description,
  applicationName: `${portfolio.person.name} Portfolio`,
  authors: [{ name: portfolio.person.name }],
  creator: portfolio.person.name,
  openGraph: {
    type: "profile",
    title: metadataContent.title,
    description: metadataContent.description,
    firstName: "Albion",
    lastName: "Selmanaj",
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
