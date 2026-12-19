"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { socials } from "@/lib/data";

export function Footer() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <footer className="overflow-hidden bg-[#161410] text-[#f3efe6]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[#f3efe6]/15 py-8">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/55">
            © {new Date().getFullYear()} Ferdy Afrizal · Indonesia
          </p>
          <nav className="flex flex-wrap gap-x-7 gap-y-2">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#f3efe6]/70 transition-colors hover:text-[#d96a55]"
              >
                {label}
              </a>
            ))}
          </nav>
          <p className="hidden font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/55 lg:block">
            {isId ? "Dibuat dengan film asli, bukan template" : "Real films, no template"}
          </p>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="translate-y-[18%] whitespace-nowrap text-center text-[13.5vw] font-semibold uppercase leading-[0.8] tracking-[-0.02em] text-[#f3efe6]"
      >
        Mr Sam<span className="font-serif-display font-light normal-case italic text-[#b63a2a]">Web3</span>
      </p>
    </footer>
  );
}
