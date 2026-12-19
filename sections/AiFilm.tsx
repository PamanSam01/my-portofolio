"use client";

import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { aiFilms } from "@/lib/data";

function thumbnailFor(url: string): string | null {
  const match = url.match(/[?&]v=([\w-]{6,})/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/maxresdefault.jpg` : null;
}

type Film = (typeof aiFilms)[number];

function FilmEntry({
  film,
  index,
  isId,
  featured = false,
}: {
  film: Film;
  index: number;
  isId: boolean;
  featured?: boolean;
}) {
  const thumb = thumbnailFor(film.url);
  const num = String(index + 1).padStart(2, "0");
  const prettyTitle = film.title
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <article>
      <a
        href={film.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden bg-[#161410]"
        aria-label={`${isId ? "Tonton" : "Watch"} ${film.title}`}
      >
        {thumb ? (
          <img
            src={thumb}
            alt={`Still from ${film.title}`}
            loading="lazy"
            className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              featured ? "aspect-[16/10] sm:aspect-[21/10]" : "aspect-video"
            }`}
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              if (!img.src.includes("hqdefault")) {
                img.src = img.src.replace("maxresdefault", "hqdefault");
              }
            }}
          />
        ) : null}
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-[#f3efe6]/95 px-3 py-1.5 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Play className="h-3 w-3 fill-current" />
          {isId ? "Tonton" : "Watch"}
        </span>
      </a>

      <div className="mt-5 flex gap-5 border-t border-[#161410]/15 pt-4">
        <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#b63a2a]">
          {num}
        </span>
        <div className="min-w-0">
          <h3
            className={`font-serif-display font-normal leading-tight text-[#161410] ${
              featured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
            }`}
          >
            {prettyTitle}
            {"subtitle" in film && film.subtitle ? (
              <span className="italic text-[#161410]/55"> — {film.subtitle}</span>
            ) : null}
          </h3>
          <p className="mt-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410]/55">
            {film.category[isId ? "id" : "en"]} · {film.venue} ·{" "}
            {film.status[isId ? "id" : "en"]}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#161410]/75 sm:text-base">
            {film.description[isId ? "id" : "en"]}
          </p>
          {"btsUrl" in film && film.btsUrl ? (
            <a
              href={film.btsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline decoration-[#b63a2a] decoration-2 underline-offset-4 hover:text-[#b63a2a]"
            >
              {isId ? "Breakdown behind-the-scenes" : "Behind-the-scenes breakdown"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function AiFilm() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const [featured, ...rest] = aiFilms;

  return (
    <section id="films" className="bg-[#f3efe6] text-[#161410]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-32">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#161410]/15 pb-4">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70">
            01 — {isId ? "Filmografi" : "Filmography"}
          </p>
          <a
            href="https://www.youtube.com/@Mrsamweb3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70 hover:text-[#b63a2a]"
          >
            youtube.com/@Mrsamweb3
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <h2 className="mt-10 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight sm:mt-14 sm:text-6xl">
          {isId ? "Lima karya, " : "Five works, "}
          <span className="font-serif-display font-light italic text-[#b63a2a]">
            {isId ? "satu benang merah." : "one through-line."}
          </span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#161410]/75">
          {isId
            ? "Karakter yang konsisten antar-shot, dan breakdown proses untuk setiap karya utama. Klik still-nya untuk menonton di YouTube."
            : "Characters who stay consistent across shots, and a process breakdown for each main piece. Click a still to watch on YouTube."}
        </p>

        <div className="mt-14 sm:mt-20">
          <FilmEntry film={featured} index={0} isId={isId} featured />
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-16 sm:mt-24 md:grid-cols-2">
          {rest.map((film, i) => (
            <div key={film.id} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <FilmEntry film={film} index={i + 1} isId={isId} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
