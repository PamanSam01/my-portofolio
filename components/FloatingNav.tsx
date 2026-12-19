"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

const links = [
  { id: "films", en: "Films", idLabel: "Film" },
  { id: "about", en: "About", idLabel: "Tentang" },
  { id: "projects", en: "Web3 Work", idLabel: "Karya Web3" },
  { id: "journey", en: "Journey", idLabel: "Perjalanan" },
  { id: "contact", en: "Contact", idLabel: "Kontak" },
];

export function FloatingNav() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const isId = lang === "id";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#161410]/10 bg-[#f3efe6]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-10">
        <a href="#home" className="flex items-baseline gap-2 text-[#161410]">
          <span className="h-2 w-2 translate-y-[-1px] rounded-full bg-[#b63a2a]" />
          <span className="text-base font-semibold tracking-tight">Mr SamWeb3</span>
          <span className="hidden font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410]/55 sm:inline">
            Ferdy Afrizal
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410]/70 transition-colors hover:text-[#b63a2a]"
            >
              {isId ? link.idLabel : link.en}
            </a>
          ))}
          <LanguageToggle />
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#161410] underline decoration-[#b63a2a] decoration-2 underline-offset-4 hover:text-[#b63a2a]"
          >
            {isId ? "Email saya" : "Email me"}
          </a>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-[#161410]"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#161410]/10 bg-[#f3efe6] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="py-2.5 font-serif-display text-2xl italic text-[#161410]"
              >
                {isId ? link.idLabel : link.en}
              </a>
            ))}
            <a
              href="mailto:mrsamweb3@gmail.com"
              className="py-2.5 text-base text-[#b63a2a]"
            >
              mrsamweb3@gmail.com
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
