"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const filmTools = [
  "HappyWan",
  "ElevenLabs",
  "Remotion",
  "3D previs",
  "Character lock",
  "Sound design",
  "Color & edit",
];

const buildTools = [
  "TypeScript",
  "React / Next.js",
  "Python / FastAPI",
  "Ethereum",
  "Solana",
  "Sui",
  "Aptos",
  "AI agents",
];

export function About() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section id="about" className="bg-[#161410] text-[#f3efe6]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-32">
        <p className="border-b border-[#f3efe6]/15 pb-4 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/60">
          02 — {isId ? "Tentang" : "About"}
        </p>

        <p className="font-serif-display mt-12 max-w-4xl text-3xl font-light leading-[1.25] sm:mt-16 sm:text-5xl">
          {isId ? (
            <>
              Dulu saya memperbaiki mesin. Sekarang saya{" "}
              <span className="italic text-[#d96a55]">menyutradarai karakter</span>{" "}
              yang tidak pernah ada.
            </>
          ) : (
            <>
              I used to fix engines. Now I{" "}
              <span className="italic text-[#d96a55]">direct characters</span> who
              never existed.
            </>
          )}
        </p>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 text-base leading-relaxed text-[#f3efe6]/80 lg:col-span-7 lg:pr-10">
            {isId ? (
              <>
                <p>
                  Saya Ferdy Afrizal, bekerja dengan nama Mr SamWeb3. Latar belakang
                  saya otomotif — lulus uji kompetensi kejuruan di Tunas Toyota tahun
                  2015 — lalu masuk Web3 tahun 2023 dan mulai membangun aplikasi
                  onchain.
                </p>
                <p>
                  Sekarang fokus saya film AI: film pendek dengan karakter yang
                  konsisten antar-shot, spec ad, dan video musik. Setiap karya utama
                  saya buat juga breakdown prosesnya, karena menurut saya cara
                  membuatnya sama menariknya dengan hasil akhirnya. Empat submission
                  Chroma Awards Season 2 saya sudah disetujui.
                </p>
                <p>
                  Di sisi engineering saya tetap membangun produk Web3 dan workflow AI
                  agent. Kombinasi itu yang saya bawa: disiplin mekanik, insting
                  builder, dan selera sinema.
                </p>
              </>
            ) : (
              <>
                <p>
                  I&apos;m Ferdy Afrizal, working as Mr SamWeb3. I trained as an
                  automotive technician — vocational competency certificate from Tunas
                  Toyota in 2015 — then moved into Web3 in 2023 and started shipping
                  onchain apps.
                </p>
                <p>
                  Now my focus is AI film: short films with characters who stay
                  consistent across shots, spec ads, and music videos. I publish a
                  process breakdown for each main piece, because how it was made is
                  half the work. Four of my Chroma Awards Season 2 submissions are
                  approved.
                </p>
                <p>
                  On the engineering side I still build Web3 products and AI agent
                  workflows. That mix is the point: mechanical discipline, a
                  builder&apos;s instinct, and a taste for cinema.
                </p>
              </>
            )}
          </div>

          <div className="space-y-10 lg:col-span-5">
            <div className="border-t border-[#f3efe6]/15 pt-5">
              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/50">
                Film
              </h3>
              <p className="font-serif-display mt-3 text-xl italic leading-relaxed text-[#f3efe6]/90">
                {filmTools.join(" · ")}
              </p>
            </div>
            <div className="border-t border-[#f3efe6]/15 pt-5">
              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/50">
                Engineering
              </h3>
              <p className="font-serif-display mt-3 text-xl italic leading-relaxed text-[#f3efe6]/90">
                {buildTools.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
