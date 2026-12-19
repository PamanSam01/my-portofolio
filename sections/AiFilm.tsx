"use client";

import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { aiFilms } from "@/lib/data";

function thumbnailFor(url: string): string | null {
  const match = url.match(/[?&]v=([\w-]{6,})/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/maxresdefault.jpg` : null;
}

export function AiFilm() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="films" className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {isId ? "Film" : "Films"}
          </h2>
          <a
            href="https://www.youtube.com/@Mrsamweb3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-white"
          >
            youtube.com/@Mrsamweb3
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {isId
            ? "Karya yang sudah terpublikasi dan ter-submit. Klik still-nya untuk menonton di YouTube."
            : "Published and submitted work. Click a still to watch on YouTube."}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {aiFilms.map((film) => {
            const thumb = thumbnailFor(film.url);
            return (
              <article key={film.id}>
                <a
                  href={film.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-lg bg-zinc-900"
                  aria-label={`${isId ? "Tonton" : "Watch"} ${film.title}`}
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={`Still from ${film.title}`}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.src.includes("hqdefault")) {
                          img.src = img.src.replace("maxresdefault", "hqdefault");
                        }
                      }}
                    />
                  ) : (
                    <span className="flex aspect-video w-full items-center justify-center bg-[#17140f] px-6 text-center">
                      <span className="font-display text-3xl uppercase tracking-wide text-zinc-500">
                        {film.title}
                      </span>
                    </span>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm">
                      <Play className="h-5 w-5 fill-current translate-x-0.5" />
                    </span>
                  </span>
                </a>

                <h3 className="mt-4 text-base font-semibold text-white">
                  {film.title}
                  {"subtitle" in film && film.subtitle ? (
                    <span className="font-normal text-zinc-400"> — {film.subtitle}</span>
                  ) : null}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {film.category[isId ? "id" : "en"]} · {film.venue} ·{" "}
                  {film.status[isId ? "id" : "en"]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {film.description[isId ? "id" : "en"]}
                </p>
                {"btsUrl" in film && film.btsUrl ? (
                  <a
                    href={film.btsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-zinc-300 underline decoration-white/30 underline-offset-4 hover:text-white"
                  >
                    {isId ? "Breakdown behind-the-scenes" : "Behind-the-scenes breakdown"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
