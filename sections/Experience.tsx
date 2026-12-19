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
    <section id="journey" className="bg-[#f4f4f1] text-[#111110]">
      <div className="mx-auto max-w-[1500px] px-5 pb-20 sm:px-10 sm:pb-32">
        <p className="border-b border-[#111110]/12 pb-4 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/55">
          04 — {isId ? "Perjalanan" : "Journey"}
        </p>

        <div className="mt-4">
          {entries.map((entry) => {
            const text = isId ? entry.id : entry.en;
            return (
              <article
                key={entry.year + text.title}
                className="grid gap-3 border-b border-[#111110]/12 py-9 sm:py-11 lg:grid-cols-12 lg:gap-10"
              >
                <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/50 lg:col-span-3">
                  {entry.year}
                </p>
                <h3 className="font-serif-display text-2xl font-bold leading-tight tracking-[-0.01em] sm:text-3xl lg:col-span-4">
                  {text.title}
                </h3>
                <p className="max-w-xl text-base leading-relaxed text-[#111110]/75 lg:col-span-5">
                  {text.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
