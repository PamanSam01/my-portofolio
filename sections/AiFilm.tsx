"use client";

import { useEffect, useMemo, useState } from "react";
import { Play, ArrowUpRight, Pause } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { aiFilms } from "@/lib/data";

type Film = {
  id: string;
  videoId: string;
  title: string;
  subtitle?: string;
  category: { en: string; id: string };
  venue: string;
  status: { en: string; id: string };
  description: { en: string; id: string };
  url: string;
  btsUrl?: string;
  auto?: boolean;
};

function videoIdFor(url: string): string {
  return url.match(/[?&]v=([\w-]{6,})/)?.[1] ?? "";
}

const curated: Film[] = aiFilms.map((f) => ({
  id: f.id,
  videoId: videoIdFor(f.url),
  title: f.title,
  subtitle: "subtitle" in f ? f.subtitle : undefined,
  category: f.category,
  venue: f.venue,
  status: f.status,
  description: f.description,
  url: f.url,
  btsUrl: "btsUrl" in f ? f.btsUrl : undefined,
}));

// Curated films and their BTS videos never reappear as auto-synced entries.
const knownIds = new Set(
  curated.flatMap((f) => [f.videoId, f.btsUrl ? videoIdFor(f.btsUrl) : ""])
);

export function AiFilm() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoFilms, setAutoFilms] = useState<Film[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pull latest uploads from the channel RSS feed via /api/youtube.
  // Anything not already curated is added automatically; on any failure
  // the curated list renders as before.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/youtube")
      .then((r) => (r.ok ? r.json() : { videos: [] }))
      .then((data: { videos?: { videoId: string; title: string; url: string; published: string }[] }) => {
        if (cancelled || !Array.isArray(data.videos)) return;
        const fresh = data.videos
          .filter((v) => v.videoId && !knownIds.has(v.videoId))
          .slice(0, 6)
          .map<Film>((v) => ({
            id: `yt-${v.videoId}`,
            videoId: v.videoId,
            title: v.title,
            category: { en: "YouTube upload", id: "Upload YouTube" },
            venue: "YouTube • Mr SamWeb3",
            status: { en: "Latest upload", id: "Upload terbaru" },
            description: {
              en: "New on the channel. Hover the still to preview, or open it on YouTube.",
              id: "Baru di channel. Arahkan kursor ke still-nya untuk preview, atau buka di YouTube.",
            },
            url: v.url,
            auto: true,
          }));
        setAutoFilms(fresh);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // New uploads first, then the curated filmography in its fixed order.
  const films = useMemo(() => [...autoFilms, ...curated], [autoFilms]);
  const film = films[Math.min(active, films.length - 1)];
  const thumb = film.videoId
    ? `https://i.ytimg.com/vi/${film.videoId}/maxresdefault.jpg`
    : null;

  const select = (i: number) => {
    setActive(i);
    setPreview(false);
  };

  const startPreview = () => {
    if (!reducedMotion && film.videoId) setPreview(true);
  };

  const togglePreviewTouch = () => {
    // Touch devices have no hover: tap the still to play/pause preview.
    if (window.matchMedia("(hover: none)").matches && !reducedMotion) {
      setPreview((p) => !p);
    }
  };

  return (
    <section id="films" className="bg-[#f4f4f1] text-[#111110]">
      <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/55">
            {isId ? "Filmografi" : "Filmography"}
          </p>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#111110]/55">
            {String(active + 1).padStart(2, "0")}/{String(films.length).padStart(2, "0")}
          </p>
        </div>

        <h2 className="font-serif-display mt-6 max-w-3xl text-4xl font-bold leading-[1.02] tracking-[-0.02em] sm:text-6xl">
          {isId ? "Karya pilihan, satu benang merah." : "Selected works, one through-line."}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111110]/65">
          {isId
            ? "Karakter yang konsisten antar-shot, dan breakdown proses untuk setiap karya utama. Arahkan kursor ke still-nya untuk preview, klik Tonton untuk membuka di YouTube. Upload baru di channel muncul otomatis di sini."
            : "Characters who stay consistent across shots, and a process breakdown for each main piece. Hover the still to preview, click Watch to open on YouTube. New channel uploads appear here automatically."}
        </p>

        <div className="mt-14 grid gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Nova numbered index */}
          <ol className="film-index-scroll max-h-[19rem] overflow-y-auto overscroll-contain pr-3 xl:col-span-4 xl:max-h-[21.5rem]">
            {films.map((f, i) => (
              <li key={f.id} className="border-t border-[#111110]/12 last:border-b">
                <button
                  type="button"
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  className="flex w-full items-baseline gap-4 py-4 text-left" title={f.title}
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
                    className={`font-serif-display min-w-0 flex-1 truncate text-xl leading-tight transition-colors sm:text-2xl ${
                      i === active
                        ? "font-bold text-[#111110]"
                        : "font-medium text-[#111110]/35 hover:text-[#111110]/70"
                    }`}
                  >
                    {f.title}
                  </span>
                  {f.auto ? (
                    <span className="font-mono-label shrink-0 text-[10px] uppercase tracking-[0.18em] text-[#e63312]">
                      {isId ? "Baru" : "New"}
                    </span>
                  ) : null}
                </button>
              </li>
            ))}
          </ol>

          {/* stage with aperture dial */}
          <div className="relative mx-auto aspect-square w-full max-w-[30rem] self-center xl:col-span-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="aperture-dial pointer-events-none absolute inset-0 h-full w-full text-[#111110]/25"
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
            <div className="absolute left-1/2 top-1/2 w-[82%] -translate-x-1/2 -translate-y-1/2">
            <div
              className="group relative block overflow-hidden bg-[#111110] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
              onMouseEnter={startPreview}
              onMouseLeave={() => setPreview(false)}
              onClick={togglePreviewTouch}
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
              {preview && film.videoId ? (
                <iframe
                  key={`preview-${film.videoId}`}
                  src={`https://www.youtube-nocookie.com/embed/${film.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${film.videoId}&playsinline=1&rel=0&modestbranding=1`}
                  title={`${film.title} preview`}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : null}
              {/* viewfinder: focus brackets lock on when the film changes */}
              <div
                key={`vf-${film.id}`}
                aria-hidden="true"
                className="viewfinder pointer-events-none absolute inset-3 z-[5] text-white mix-blend-difference"
              >
                <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-current" />
                <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-current" />
                <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-current" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-current" />
                <span className="absolute left-1/2 top-0 -translate-x-1/2 font-mono-label text-[10px] uppercase tracking-[0.22em]">
                  35mm · f/1.8
                </span>
                <span className="absolute right-0 top-7 font-mono-label text-[10px] uppercase tracking-[0.22em]">
                  {String(active + 1).padStart(3, "0")}
                </span>
              </div>
              <a
                href={film.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#e63312] px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#111110]"
                aria-label={`${isId ? "Tonton" : "Watch"} ${film.title} ${isId ? "di YouTube" : "on YouTube"}`}
              >
                <Play className="h-3 w-3 fill-current" />
                {isId ? "Tonton" : "Watch"}
              </a>
              {preview ? (
                <span className="pointer-events-none absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-white">
                  <Pause className="h-3 w-3" />
                  {isId ? "Preview" : "Preview"}
                </span>
              ) : null}
            </div>
            {/* EXIF-style caption: real metadata, mono, under the still */}
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#111110]/55">
              <span>{film.category[isId ? "id" : "en"]}</span>
              <span>{film.venue}</span>
              <span className="text-[#e63312]">{film.status[isId ? "id" : "en"]}</span>
            </p>
            </div>
          </div>

          {/* spec column */}
          <div className="xl:col-span-3">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#e63312]">
              {String(active + 1).padStart(3, "0")} — {film.venue}
            </p>
            <h3 className="font-serif-display mt-3 text-3xl font-bold leading-tight tracking-[-0.01em]">
              {film.title}
              {film.subtitle ? (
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
            {film.btsUrl ? (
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

        <a
          href="https://www.youtube.com/@Mrsamweb3"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-14 inline-flex items-center gap-2 rounded-full bg-[#111110] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e63312]"
        >
          youtube.com/@Mrsamweb3
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
