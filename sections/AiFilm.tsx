"use client";

import { useState } from "react";
import { Play, ArrowUpRight, Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { aiFilms } from "@/lib/data";

function thumbnailFor(url: string): string | null {
  const match = url.match(/[?&]v=([\w-]{6,})/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/maxresdefault.jpg` : null;
}

export function AiFilm() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const [active, setActive] = useState(0);
  const film = aiFilms[active];
  const thumb = thumbnailFor(film.url);

  return (
    <section id="films" className="bg-[#f4f4f1] text-[#111110]">
      <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/55">
            {isId ? "Filmografi" : "Filmography"}
          </p>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/55">
            {String(active + 1).padStart(2, "0")}/05
          </p>
        </div>

        <h2 className="font-serif-display mt-6 max-w-3xl text-4xl font-bold leading-[1.02] tracking-[-0.02em] sm:text-6xl">
          {isId ? "Lima karya, satu benang merah." : "Five works, one through-line."}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111110]/65">
          {isId
            ? "Karakter yang konsisten antar-shot, dan breakdown proses untuk setiap karya utama. Pilih judulnya, klik still-nya untuk menonton."
            : "Characters who stay consistent across shots, and a process breakdown for each main piece. Pick a title, click the still to watch."}
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Nova numbered index */}
          <ol className="lg:col-span-4">
            {aiFilms.map((f, i) => (
              <li key={f.id} className="border-t border-[#111110]/12 last:border-b">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="flex w-full items-baseline gap-4 py-4 text-left"
                  aria-pressed={i === active}
                >
                  <span
                    className={`font-mono-label text-[11px] tracking-[0.18em] ${
                      i === active ? "text-[#e63312]" : "text-[#111110]/40"
                    }`}
                  >
                    {String(i + 1).padStart(3, "0")}
                  </span>
                  <span
                    className={`font-serif-display text-xl leading-tight transition-colors sm:text-2xl ${
                      i === active
                        ? "font-bold text-[#111110]"
                        : "font-medium text-[#111110]/35 hover:text-[#111110]/70"
                    }`}
                  >
                    {f.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* stage with aperture dial */}
          <div className="relative lg:col-span-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[115%] -translate-x-1/2 -translate-y-1/2 text-[#111110]/20"
            >
              <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="0.4" />
              {Array.from({ length: 72 }).map((_, i) => {
                const a = (i * Math.PI) / 36;
                const long = i % 6 === 0;
                const r1 = long ? 88 : 93;
                return (
                  <line
                    key={i}
                    x1={100 + r1 * Math.cos(a)}
                    y1={100 + r1 * Math.sin(a)}
                    x2={100 + 97 * Math.cos(a)}
                    y2={100 + 97 * Math.sin(a)}
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                );
              })}
            </svg>
            <a
              href={film.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden bg-[#111110] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
              aria-label={`${isId ? "Tonton" : "Watch"} ${film.title}`}
            >
              {thumb ? (
                <img
                  key={film.id}
                  src={thumb}
                  alt={`Still from ${film.title}`}
                  className="film-still aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (!img.src.includes("hqdefault")) {
                      img.src = img.src.replace("maxresdefault", "hqdefault");
                    }
                  }}
                />
              ) : null}
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#e63312] px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-white">
                <Play className="h-3 w-3 fill-current" />
                {isId ? "Tonton" : "Watch"}
              </span>
            </a>
          </div>

          {/* spec column */}
          <div className="lg:col-span-3">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#e63312]">
              {String(active + 1).padStart(3, "0")} — {film.venue}
            </p>
            <h3 className="font-serif-display mt-3 text-3xl font-bold leading-tight tracking-[-0.01em]">
              {film.title}
              {"subtitle" in film && film.subtitle ? (
                <span className="block text-xl font-medium text-[#111110]/50">
                  {film.subtitle}
                </span>
              ) : null}
            </h3>
            <p className="mt-3 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#111110]/55">
              {film.category[isId ? "id" : "en"]} · {film.status[isId ? "id" : "en"]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#111110]/75 sm:text-base">
              {film.description[isId ? "id" : "en"]}
            </p>
            {"btsUrl" in film && film.btsUrl ? (
              <a
                href={film.btsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#111110]/25 px-4 py-2 text-[13px] font-semibold transition-colors hover:border-[#e63312] hover:text-[#e63312]"
              >
                {isId ? "Breakdown behind-the-scenes" : "Behind-the-scenes breakdown"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Nova editorial table */}
        <div className="mt-20 hidden md:block">
          <div className="grid grid-cols-12 gap-6 pb-3 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/60">
            <span className="col-span-1">No.</span>
            <span className="col-span-4">{isId ? "Judul" : "Title"}</span>
            <span className="col-span-3">{isId ? "Kategori" : "Category"}</span>
            <span className="col-span-3">Venue</span>
            <span className="col-span-1 text-right">Link</span>
          </div>
          {aiFilms.map((f, i) => (
            <a
              key={f.id}
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-12 items-baseline gap-6 border-t border-[#111110]/12 py-4 last:border-b"
            >
              <span className="col-span-1 font-mono-label text-[11px] tracking-[0.18em] text-[#111110]/60">
                {String(i + 1).padStart(3, "0")}
              </span>
              <span className="font-serif-display col-span-4 text-lg font-semibold group-hover:text-[#e63312]">
                {f.title}
              </span>
              <span className="col-span-3 text-sm text-[#111110]/65">
                {f.category[isId ? "id" : "en"]}
              </span>
              <span className="col-span-3 text-sm text-[#111110]/65">{f.venue}</span>
              <span className="col-span-1 flex justify-end text-[#111110]/60 group-hover:text-[#e63312]">
                <Plus className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>

        <a
          href="https://www.youtube.com/@Mrsamweb3"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#111110] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e63312]"
        >
          youtube.com/@Mrsamweb3
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
