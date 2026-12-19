"use client";

import { Play, ArrowDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Hero() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="home" className="bg-[#f3efe6] text-[#161410]">
      <div className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-10 sm:pt-36">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#161410]/15 pb-4">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70">
            Ferdy Afrizal — Indonesia
          </p>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70">
            @MrSamweb3
          </p>
          <p className="hidden font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70 sm:block">
            {isId ? "Film AI · Web3" : "AI Film · Web3"}
          </p>
        </div>

        <h1 className="mt-10 leading-[0.88] tracking-[-0.02em] sm:mt-14">
          <span className="block text-[15vw] font-semibold uppercase sm:text-[11.5vw] lg:text-[10rem]">
            {isId ? "Film pendek" : "AI short"}
          </span>
          <span className="font-serif-display block text-[15vw] font-light italic text-[#b63a2a] sm:text-[11.5vw] lg:text-[10rem]">
            {isId ? "buatan AI." : "films."}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 pb-14 sm:mt-14 sm:pb-20 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-xl text-base leading-relaxed text-[#161410]/80 sm:text-lg lg:col-span-6">
            {isId
              ? "Empat submission saya di Chroma Awards Season 2 sudah disetujui — dua film utama dan dua breakdown behind-the-scenes. Di luar film, saya membangun produk Web3 dan workflow AI agent. Dulu saya mekanik otomotif; sekarang saya menyutradarai karakter yang tidak pernah ada."
              : "Four of my Chroma Awards Season 2 submissions are approved — two main films and two behind-the-scenes breakdowns. Outside film, I build Web3 products and AI agent workflows. I used to fix cars; now I direct characters who never existed."}
          </p>
          <div className="flex flex-wrap items-start gap-x-10 gap-y-4 lg:col-span-6 lg:justify-end">
            <a href="#films" className="group inline-flex items-center gap-2 text-sm font-medium">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#161410]/30 transition-colors group-hover:bg-[#161410] group-hover:text-[#f3efe6]">
                <ArrowDown className="h-4 w-4" />
              </span>
              {isId ? "Lihat filmnya" : "Watch the films"}
            </a>
            <a
              href="mailto:mrsamweb3@gmail.com"
              className="pt-2 text-sm font-medium underline decoration-[#b63a2a] decoration-2 underline-offset-8 hover:text-[#b63a2a]"
            >
              mrsamweb3@gmail.com
            </a>
          </div>
        </div>
      </div>

      <figure>
        <a
          href="https://www.youtube.com/watch?v=6U7qCs5gvD4"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden bg-[#161410]"
          aria-label="Watch THE LAST TUNER on YouTube"
        >
          <img
            src="https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"
            alt="Still from THE LAST TUNER"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:aspect-[21/9]"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://i.ytimg.com/vi/6U7qCs5gvD4/hqdefault.jpg";
            }}
          />
          <span className="absolute left-5 top-5 font-mono-label text-[11px] uppercase tracking-[0.22em] text-white/90 sm:left-10 sm:top-8">
            01 — Featured film
          </span>
          <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 bg-[#f3efe6] px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410] transition-colors group-hover:bg-[#b63a2a] group-hover:text-white sm:bottom-8 sm:right-10">
            <Play className="h-3.5 w-3.5 fill-current" />
            Play — 2:03
          </span>
        </a>
        <figcaption className="mx-auto flex max-w-[1400px] flex-wrap items-baseline justify-between gap-2 px-5 py-4 sm:px-10">
          <span className="text-sm text-[#161410]/70">
            <span className="font-serif-display text-lg italic text-[#161410]">The Last Tuner</span>
            {" — "}
            {isId
              ? "film pendek sci-fi. Chroma Awards Season 2, kategori Film & TV."
              : "sci-fi short film. Chroma Awards Season 2, Film & TV category."}
          </span>
          <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/50">
            2026
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
