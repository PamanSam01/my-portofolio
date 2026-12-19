"use client";

import { motion } from "framer-motion";
import { Play, Youtube, ArrowUpRight, Clapperboard, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ShurikenIcon } from "@/components/ornaments/KonohaIcons";
import { aiFilms } from "@/lib/data";

export function AiFilm() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  const stats = [
    {
      value: "4",
      label: isId
        ? "Submission Chroma Awards Season 2 disetujui"
        : "Approved Chroma Awards Season 2 submissions",
    },
    {
      value: "2 + 2",
      label: isId
        ? "Karya utama + breakdown BTS"
        : "Main works + BTS breakdowns",
    },
    {
      value: "35mm",
      label: isId
        ? "Bahasa visual: heist comedy & spec ad mewah"
        : "Visual language: heist comedy & luxury spec ads",
    },
  ];

  return (
    <section
      id="films"
      className="relative z-10 overflow-hidden px-5 py-20 md:py-32 sm:px-8 lg:px-14 bg-[#080506] border-t border-[#ff3838]/15"
    >
      {/* Screening-room backdrop: same Konoha sunset world as the hero, dimmed */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/images/konoha-background.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-[0.14] filter saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080506] via-[#080506]/70 to-[#080506]" />
      </div>
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] bg-[#ff3838]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[550px] h-[550px] bg-[#ff7844]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl z-10">
        {/* Section heading, same language as Projects */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="flex flex-col items-start max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-[2px] w-8 bg-[#ff3838]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#ff3838] uppercase drop-shadow-[0_0_10px_rgba(255,56,56,0.7)] flex items-center gap-1.5">
                <ShurikenIcon className="w-3.5 h-3.5 text-[#ff7844] animate-spin-slow" />
                <span>AI映画 • AI FILM STUDIO</span>
              </span>
              <span className="h-[2px] w-8 bg-[#ff3838]" />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-display">
              {isId ? "Film AI — Mr SamWeb3" : "AI Film — Mr SamWeb3"}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              {isId
                ? "Studio film AI milik Ferdy Afrizal (Mr SamWeb3): film pendek dengan karakter terkunci, spec commercial, dan breakdown proses produksi. Empat submission Chroma Awards Season 2 sudah disetujui, dua karya utama plus dua BTS."
                : "The AI film studio of Ferdy Afrizal (Mr SamWeb3): character-locked short films, spec commercials, and production breakdowns. Four Chroma Awards Season 2 submissions approved — two main works plus two BTS films."}
            </p>
          </div>

          <a
            href="https://www.youtube.com/@Mrsamweb3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#e52e2e] via-[#ff3b3b] to-[#ff5722] shadow-[0_0_25px_rgba(229,46,46,0.55)] hover:shadow-[0_0_35px_rgba(255,59,59,0.85)] hover:scale-105 transition-all shrink-0"
          >
            <Youtube className="w-4 h-4" />
            <span>{isId ? "Tonton di YouTube" : "Watch on YouTube"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Proof strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl bg-[#120a0d]/80 border border-[#ff3838]/20 px-5 py-4 backdrop-blur-xl"
            >
              <span className="font-display text-3xl sm:text-4xl text-[#ff3838] drop-shadow-[0_0_16px_rgba(255,56,56,0.6)]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-zinc-300 leading-snug">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Film cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8">
          {aiFilms.map((film, idx) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#120a0d]/90 border border-[#ff3838]/20 hover:border-[#ff3838]/70 shadow-[0_10px_35px_rgba(0,0,0,0.75)] hover:shadow-[0_0_40px_rgba(255,56,56,0.25)] backdrop-blur-xl transition-all duration-300"
            >
              {/* Poster: typographic one-sheet in the site palette */}
              <a
                href={film.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-video overflow-hidden bg-gradient-to-br from-[#1b0e11] via-[#120a0d] to-black"
                aria-label={`${isId ? "Tonton" : "Watch"} ${film.title}`}
              >
                <img
                  src="/images/konoha-background.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <span className="absolute top-3 right-4 font-display text-5xl text-[#ff3838]/35 select-none">
                  {film.kanji}
                </span>
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                  <BadgeCheck className="w-3 h-3" />
                  {film.status[isId ? "id" : "en"]}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#ff3838]/90 text-white shadow-[0_0_30px_rgba(255,56,56,0.7)] group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-4 right-4">
                  <span className="block font-display text-2xl sm:text-3xl uppercase leading-none tracking-wide text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                    {film.title}
                  </span>
                  {"subtitle" in film && film.subtitle ? (
                    <span className="mt-1 block text-xs font-mono italic text-[#ff7844]">
                      {film.subtitle}
                    </span>
                  ) : null}
                </span>
              </a>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#ff7844]">
                  <Clapperboard className="w-3.5 h-3.5" />
                  <span>{film.category[isId ? "id" : "en"]}</span>
                </div>
                <p className="mt-1 text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {film.venue}
                </p>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  {film.description[isId ? "id" : "en"]}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                    {film.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={film.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-white bg-gradient-to-r from-[#ff3838] to-[#e52e2e] shadow-[0_0_15px_rgba(255,56,56,0.4)] hover:scale-105 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isId ? "Tonton Karyanya" : "Watch the Film"}</span>
                  </a>
                  {"btsUrl" in film && film.btsUrl ? (
                    <a
                      href={film.btsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 transition-colors"
                    >
                      <span>{isId ? "Breakdown BTS" : "BTS Breakdown"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#ff7844]" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
