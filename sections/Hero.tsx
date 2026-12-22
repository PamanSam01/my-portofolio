"use client";

import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LENS_IMG } from "@/lib/lens";
import { CameraAssembly } from "@/components/CameraAssembly";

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
    <section id="home" className="relative h-[215vh] bg-[#e63312] px-3 pb-3 pt-[5.25rem] sm:px-5 sm:pb-5 lg:h-[270vh]" >
      <div className="sticky top-[5.25rem] mx-auto max-w-[1500px]">
        <div className="flex items-baseline justify-between px-2 pb-3 text-black">
          <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em]">
            ● {isId ? "Pembuat film AI" : "AI Filmmaker"}
          </p>
          <p className="hidden font-mono-label text-[11px] font-medium uppercase tracking-[0.22em] sm:block">
            Ferdy Afrizal — Indonesia
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a09] text-[#f7f7f4] sm:rounded-[2.5rem]">
          <CameraAssembly />
          <div style={{ opacity: "var(--hero-reveal, 0)" }} className="relative z-10 grid gap-5 px-5 pb-6 pt-6 sm:px-12 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:pb-12">
            <div className="lg:col-span-7 lg:pr-6">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-white/55">
                Mr SamWeb3 · @MrSamweb3
              </p>
              <h1 className="anim-hero-title font-serif-display mt-3 text-[11.5vw] lg:mt-5 font-extrabold leading-[0.95] tracking-[-0.015em] sm:text-6xl lg:text-[4.4rem] xl:text-[5.6rem]">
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
              <p className="anim-hero-sub mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-lg lg:mt-6">
                {isId
                  ? "Empat submission Chroma Awards Season 2 saya sudah disetujui — dua film utama, dua breakdown behind-the-scenes. Dulu mekanik otomotif, sekarang menyutradarai karakter yang tidak pernah ada."
                  : "Four of my Chroma Awards Season 2 submissions are approved — two main films, two behind-the-scenes breakdowns. I used to fix cars; now I direct characters who never existed."}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-8">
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

            <div className="relative mx-auto aspect-square w-full max-w-[19rem] self-center sm:max-w-[24rem] lg:col-span-5 lg:max-w-[30rem]">
              <img src={LENS_IMG} alt="" aria-hidden="true" className="hero-lens-photo pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_35px_50px_rgba(0,0,0,0.55)]" />
              <div className="absolute left-1/2 top-1/2 w-[63%] -translate-x-1/2 -translate-y-1/2">
                <a
                  href="https://www.youtube.com/watch?v=6U7qCs5gvD4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-lens-stage group relative block origin-center overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]"
                  aria-label="Watch THE LAST TUNER on YouTube"
                >
                  <img
                    src="https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"
                    alt="Still from THE LAST TUNER"
                    className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://i.ytimg.com/vi/6U7qCs5gvD4/hqdefault.jpg";
                    }}
                  />
                  <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-black/70 px-2.5 py-1 font-mono-label text-[8px] uppercase tracking-[0.14em] text-white backdrop-blur lg:bottom-3 lg:left-3 lg:px-3.5 lg:py-1.5 lg:text-[10px] lg:tracking-[0.18em]">
                    <Play className="h-3 w-3 fill-current" />
                    The Last Tuner — 2:03
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div style={{ opacity: "var(--hero-reveal, 0)" }} className="anim-proof relative z-10 grid gap-3 px-6 pb-8 sm:grid-cols-3 sm:px-12 sm:pb-12 xl:-mt-20 xl:max-w-3xl">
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
