"use client";

import { Play, ArrowDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Hero() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="home" className="px-5 pt-32 pb-16 sm:px-8 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm text-zinc-400">
          Ferdy Afrizal · {isId ? "Indonesia" : "Indonesia"} · @MrSamweb3
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
          {isId
            ? "Saya membuat film pendek AI."
            : "I make AI short films."}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {isId
            ? "Empat submission saya di Chroma Awards Season 2 sudah disetujui — dua film utama dan dua breakdown behind-the-scenes. Di luar film, saya membangun produk Web3 dan workflow AI agent. Dulu saya mekanik otomotif; sekarang saya menyutradarai karakter yang tidak pernah ada."
            : "Four of my Chroma Awards Season 2 submissions are approved — two main films and two behind-the-scenes breakdowns. Outside film, I build Web3 products and AI agent workflows. I used to fix cars; now I direct characters who never existed."}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#films"
            className="inline-flex items-center gap-2 rounded-full bg-[#c93a2e] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#b03226]"
          >
            <Play className="h-4 w-4 fill-current" />
            {isId ? "Lihat filmnya" : "Watch the films"}
          </a>
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-white/50"
          >
            mrsamweb3@gmail.com
          </a>
        </div>

        <figure className="mt-14">
          <a
            href="https://www.youtube.com/watch?v=6U7qCs5gvD4"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-lg bg-zinc-900"
          >
            <img
              src="https://i.ytimg.com/vi/6U7qCs5gvD4/maxresdefault.jpg"
              alt="Still from THE LAST TUNER"
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://i.ytimg.com/vi/6U7qCs5gvD4/hqdefault.jpg";
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                <Play className="h-7 w-7 fill-current translate-x-0.5" />
              </span>
            </span>
          </a>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-zinc-400">
            <span>
              <span className="font-medium text-zinc-100">THE LAST TUNER</span>
              {" — "}
              {isId
                ? "film pendek sci-fi, 2:03. Chroma Awards Season 2, kategori Film & TV."
                : "sci-fi short film, 2:03. Chroma Awards Season 2, Film & TV category."}
            </span>
            <a href="#films" className="inline-flex items-center gap-1 text-zinc-300 hover:text-white">
              {isId ? "Semua film" : "All films"}
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
