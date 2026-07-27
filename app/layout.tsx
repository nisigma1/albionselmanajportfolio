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
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${portfolio.person.name}, Accounting & Finance Specialist`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataContent.title,
    description: metadataContent.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d171b" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const s=localStorage.getItem("albion-theme");const d=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=s||(d?"dark":"light")}catch(e){document.documentElement.dataset.theme="light"}})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
