"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects } from "@/lib/data";

export function Projects() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const key = isId ? "id" : "en";

  return (
    <section id="projects" className="bg-[#f3efe6] text-[#161410]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-32">
        <p className="border-b border-[#161410]/15 pb-4 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#161410]/70">
          03 — {isId ? "Karya Web3" : "Web3 work"}
        </p>

        <h2 className="mt-10 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight sm:mt-14 sm:text-6xl">
          {isId ? "Tiga produk, " : "Three products, "}
          <span className="font-serif-display font-light italic text-[#b63a2a]">
            {isId ? "semuanya live." : "all live."}
          </span>
        </h2>

        <div className="mt-14 sm:mt-20">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="grid gap-4 border-t border-[#161410]/15 py-9 last:border-b sm:py-11 lg:grid-cols-12 lg:gap-10"
            >
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#b63a2a] lg:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-serif-display text-3xl font-normal leading-tight lg:col-span-4 sm:text-4xl">
                {project.title.charAt(0) + project.title.slice(1).toLowerCase()}
                <span className="ml-3 align-middle font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410]/50">
                  {project.year}
                </span>
              </h3>
              <div className="lg:col-span-5">
                <p className="max-w-xl text-base leading-relaxed text-[#161410]/80">
                  {project.description[key]}
                </p>
                <p className="mt-3 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410]/50">
                  {project.tags[key].join(" · ")}
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium underline decoration-[#b63a2a] decoration-2 underline-offset-4 hover:text-[#b63a2a]"
                >
                  {isId ? "Buka situsnya" : "Visit"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
