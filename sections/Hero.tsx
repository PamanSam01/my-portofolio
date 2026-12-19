"use client";

import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const proofCards = [
  {
    title: "THE LAST TUNER",
    metaEn: "Chroma · Film & TV",
    metaId: "Chroma · Film & TV",
    pill: "2:03",
  },
  {
    title: "SILENTIA",
    metaEn: "Chroma · Ad",
    metaId: "Chroma · Iklan",
    pill: "0:31",
  },
  {
    titleEn: "4 submissions",
    titleId: "4 submission",
    metaEn: "Approved · Chroma S2",
    metaId: "Disetujui · Chroma S2",
    pill: "✓",
  },
];

export function Hero() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="home" className="bg-[#e63312] px-3 pb-3 pt-[5.25rem] sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex items-baseline justify-between px-2 pb-3 text-black">
          <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em]">
            ● {isId ? "Pembuat film AI" : "AI Filmmaker"}
          </p>
          <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em]">
            Ferdy Afrizal — Indonesia
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a09] text-[#f7f7f4] sm:rounded-[2.5rem]">
          {/* aperture ring, Nova dial motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-24 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 text-white/15 lg:block"
          >
            <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
            {Array.from({ length: 60 }).map((_, i) => {
              const a = (i * Math.PI) / 30;
              const long = i % 5 === 0;
              const r1 = long ? 86 : 91;
              return (
                <line
                  key={i}
                  x1={100 + r1 * Math.cos(a)}
                  y1={100 + r1 * Math.sin(a)}
                  x2={100 + 96 * Math.cos(a)}
                  y2={100 + 96 * Math.sin(a)}
                  stroke="currentColor"
                  strokeWidth="0.7"
                />
              );
            })}
          </svg>

          <div className="relative grid gap-10 px-6 pb-8 pt-10 sm:px-12 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:pb-12">
            <div className="lg:col-span-7 lg:pr-6">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-white/55">
                Mr SamWeb3 · @MrSamweb3
              </p>
              <h1 className="font-serif-display mt-5 text-[13.5vw] font-extrabold leading-[0.95] tracking-[-0.015em] sm:text-7xl lg:text-[5.6rem]">
                {isId ? (
                  <>
                    Film pendek AI
                    <br />
                    yang terasa{" "}<span className="text-[#e63312]">nyata</span>
                  </>
                ) : (
                  <>
                    AI short films
                    <br />
                    that feel{" "}<span className="text-[#e63312]">real</span>
                  </>
                )}
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                {isId
                  ? "Empat submission Chroma Awards Season 2 saya sudah disetujui — dua film utama, dua breakdown behind-the-scenes. Dulu mekanik otomotif, sekarang menyutradarai karakter yang tidak pernah ada."
                  : "Four of my Chroma Awards Season 2 submissions are approved — two main films, two behind-the-scenes breakdowns. I used to fix cars; now I direct characters who never existed."}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#films"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e63312] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#c92a0e]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  {isId ? "Lihat filmnya" : "Watch the films"}
                </a>
                <a
                  href="https://www.youtube.com/@Mrsamweb3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white/85"
                >
                  YouTube
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <a
                href="https://www.youtube.com/watch?v=6U7qCs5gvD4"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-3xl lg:-mr-12 lg:mt-4"
                aria-label="Watch THE LAST TUNER on YouTube"
              >
                <img
                  src="https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"
                  alt="Still from THE LAST TUNER"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-[5/4]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://i.ytimg.com/vi/6U7qCs5gvD4/hqdefault.jpg";
                  }}
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur">
                  <Play className="h-3 w-3 fill-current" />
                  The Last Tuner — 2:03
                </span>
              </a>
            </div>
          </div>

          <div className="relative grid gap-3 px-6 pb-8 sm:grid-cols-3 sm:px-12 sm:pb-12 lg:-mt-20 lg:max-w-3xl">
            {proofCards.map((card) => (
              <div
                key={card.title ?? card.titleEn}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.07] px-4 py-3.5 backdrop-blur"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {isId ? card.title ?? card.titleId : card.title ?? card.titleEn}
                  </p>
                  <p className="truncate text-xs text-white/55">
                    {isId ? card.metaId : card.metaEn}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#e63312] px-2.5 py-1 font-mono-label text-[11px] font-medium text-white">
                  {card.pill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
