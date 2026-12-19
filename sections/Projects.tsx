"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects } from "@/lib/data";

export function Projects() {
  const { lang } = useLanguage();
  const isId = lang === "id";
  const key = isId ? "id" : "en";

  return (
    <section id="projects" className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {isId ? "Karya Web3" : "Web3 work"}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {isId
            ? "Tiga produk yang live dan bisa dibuka sekarang."
            : "Three products that are live and openable right now."}
        </p>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {projects.map((project) => (
            <article
              key={project.id}
              className="grid gap-3 py-7 sm:grid-cols-[1fr_2fr_auto] sm:items-baseline sm:gap-8"
            >
              <h3 className="text-lg font-semibold text-white">
                {project.title}
                <span className="ml-2 text-sm font-normal text-zinc-500">
                  {project.year}
                </span>
              </h3>
              <div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {project.description[key]}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {project.tags[key].join(" · ").toLowerCase()}
                </p>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-zinc-100 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                {isId ? "Buka situsnya" : "Visit"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
