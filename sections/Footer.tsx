"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { socials } from "@/lib/data";

export function Footer() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Ferdy Afrizal (Mr SamWeb3) ·{" "}
          {isId ? "Indonesia" : "Indonesia"}
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
