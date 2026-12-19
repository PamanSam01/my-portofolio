import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "Mr SamWeb3 (Ferdy Afrizal) — AI Short Films",
  description:
    "AI short films by Ferdy Afrizal (Mr SamWeb3), Indonesia. Four approved Chroma Awards Season 2 submissions, spec ads, music videos, and Web3 products.",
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f3efe6] text-[#161410]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
