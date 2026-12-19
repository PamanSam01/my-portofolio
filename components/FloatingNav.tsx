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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0e0d0c]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="text-base font-semibold tracking-tight text-white">
          Mr SamWeb3
          <span className="ml-2 hidden text-sm font-normal text-zinc-400 sm:inline">
            Ferdy Afrizal
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-zinc-300 transition-colors hover:text-white"
            >
              {isId ? link.idLabel : link.en}
            </a>
          ))}
          <LanguageToggle />
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="rounded-full bg-[#f2efe9] px-4 py-2 text-sm font-medium text-[#0e0d0c] transition-colors hover:bg-white"
          >
            {isId ? "Email saya" : "Email me"}
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-zinc-200"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base text-zinc-200"
              >
                {isId ? link.idLabel : link.en}
              </a>
            ))}
            <a href="mailto:mrsamweb3@gmail.com" className="py-2.5 text-base text-white">
              mrsamweb3@gmail.com
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
