"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const entries = [
  {
    year: "2026",
    en: {
      title: "AI film",
      body: "Four Chroma Awards Season 2 submissions approved: THE LAST TUNER and SILENTIA, each with a behind-the-scenes breakdown. Also publishing music videos and microdramas on YouTube as Mr SamWeb3.",
    },
    id: {
      title: "Film AI",
      body: "Empat submission Chroma Awards Season 2 disetujui: THE LAST TUNER dan SILENTIA, masing-masing dengan breakdown behind-the-scenes. Juga menerbitkan video musik dan mikrodrama di YouTube sebagai Mr SamWeb3.",
    },
  },
  {
    year: "2025 — 2026",
    en: {
      title: "AI agents and automation",
      body: "Python and FastAPI services, LLM integrations, and agent workflows — including Hermes Agent experiments and Google Developer Groups' #JuaraVibeCoding.",
    },
    id: {
      title: "AI agent dan otomasi",
      body: "Layanan Python dan FastAPI, integrasi LLM, dan workflow agent — termasuk eksperimen Hermes Agent dan #JuaraVibeCoding dari Google Developer Groups.",
    },
  },
  {
    year: "2024 — 2025",
    en: {
      title: "Onchain builder",
      body: "Shipped dApps and frontends across Ethereum, Solana, Aptos, and Sui. The three live products above come from this period.",
    },
    id: {
      title: "Builder onchain",
      body: "Merilis dApp dan frontend di Ethereum, Solana, Aptos, dan Sui. Tiga produk live di atas berasal dari periode ini.",
    },
  },
  {
    year: "2023 — 2024",
    en: {
      title: "Into Web3",
      body: "Started with community, testnets, and onchain governance — learning how digital ownership and identity actually work.",
    },
    id: {
      title: "Masuk Web3",
      body: "Mulai dari komunitas, testnet, dan tata kelola onchain — mempelajari cara kerja kepemilikan dan identitas digital.",
    },
  },
  {
    year: "2015",
    en: {
      title: "Automotive technician",
      body: "Passed the industrial vocational competency assessment with Tunas Toyota and SMK Mahardhika. Mechanical precision and methodical diagnostics are still how I approach production problems.",
    },
    id: {
      title: "Teknisi otomotif",
      body: "Lulus uji kompetensi kejuruan industri bersama Tunas Toyota dan SMK Mahardhika. Presisi mekanik dan diagnostik yang metodis masih jadi cara saya menghadapi masalah produksi.",
    },
  },
];

export function Experience() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="journey" className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {isId ? "Perjalanan" : "Journey"}
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {entries.map((entry) => {
            const text = isId ? entry.id : entry.en;
            return (
              <article
                key={entry.year + text.title}
                className="grid gap-1 py-6 sm:grid-cols-[7rem_1fr] sm:gap-8"
              >
                <p className="text-sm font-medium text-zinc-500">{entry.year}</p>
                <div>
                  <h3 className="text-base font-semibold text-white">{text.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-300">{text.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
