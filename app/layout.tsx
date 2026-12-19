import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { faviconDataUri } from "@/lib/logo";

export const metadata: Metadata = {
  icons: { icon: faviconDataUri, apple: faviconDataUri },
  title: "Mr SamWeb3 (Ferdy Afrizal) — AI Short Films",
  description:
    "AI short films by Ferdy Afrizal (Mr SamWeb3), Indonesia. Four approved Chroma Awards Season 2 submissions, spec ads, music videos, and Web3 products.",
  openGraph: {
    title: "Mr SamWeb3 (Ferdy Afrizal) — AI Short Films",
    description:
      "Four approved Chroma Awards Season 2 submissions. AI short films, spec ads, and music videos from Indonesia.",
    type: "website",
    images: ["https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mr SamWeb3 (Ferdy Afrizal) — AI Short Films",
    images: ["https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a09] text-[#f7f7f4]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
