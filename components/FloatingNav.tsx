"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { logoDataUri } from "@/lib/logo";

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
  const [active, setActive] = useState("films");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const initial =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("theme", next);
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-8 w-8 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const link of links) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  const isId = lang === "id";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[4.5rem] max-w-[1500px] items-center justify-between px-4 sm:px-8">
        <a href="#home" className="flex items-center gap-2 rounded-full bg-[#141412]/90 py-1.5 pl-1.5 pr-4 text-white backdrop-blur">
          <img src={logoDataUri} alt="Mr SamWeb3 logo" className="h-8 w-8 rounded-full object-cover" />
          <span className="whitespace-nowrap text-sm font-semibold tracking-tight sm:text-base">Mr SamWeb3</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full bg-[#1c1c1a]/90 p-1.5 backdrop-blur lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                active === link.id
                  ? "bg-[#e63312] text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {isId ? link.idLabel : link.en}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 rounded-full bg-[#141412]/90 py-1.5 pl-5 pr-1.5 text-white backdrop-blur lg:flex">
          {themeButton}
          <LanguageToggle />
          <a
            href="mailto:mrsamweb3@gmail.com"
            className="rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-black transition-colors hover:bg-[#e63312] hover:text-white"
          >
            {isId ? "Email saya" : "Email me"}
          </a>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-[#141412]/90 px-4 py-1.5 text-white backdrop-blur lg:hidden">
          {themeButton}
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-4 rounded-3xl bg-[#141412] p-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="rounded-full px-4 py-3 text-base font-medium text-white hover:bg-white/10"
              >
                {isId ? link.idLabel : link.en}
              </a>
            ))}
            <a
              href="mailto:mrsamweb3@gmail.com"
              className="mt-2 rounded-full bg-[#e63312] px-4 py-3 text-center text-base font-semibold text-white"
            >
              mrsamweb3@gmail.com
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
