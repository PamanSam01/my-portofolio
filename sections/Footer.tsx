"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
  useLanguage();

  return (
    <footer className="overflow-hidden bg-[#091864] text-white">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-white/15 py-8">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-white/55">
            © {new Date().getFullYear()} Ferdy Afrizal / Mr SamWeb3 / Indonesia
          </p>
          <a
            href="#home"
            className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-[#ff5a3c]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="anim-wordmark font-serif-display translate-y-[16%] whitespace-nowrap text-center text-[13vw] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] text-white"
      >
        Mr Sam<span className="text-[#e63312]">Web3</span>
      </p>
    </footer>
  );
}
