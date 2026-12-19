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
    <section id="about" className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {isId ? "Tentang saya" : "About"}
        </h2>

        <div>
          <div className="space-y-4 text-base leading-relaxed text-zinc-300">
            {isId ? (
              <>
                <p>
                  Saya Ferdy Afrizal, bekerja dengan nama Mr SamWeb3. Latar belakang saya
                  otomotif — lulus uji kompetensi kejuruan di Tunas Toyota tahun 2015 —
                  lalu masuk Web3 tahun 2023 dan mulai membangun aplikasi onchain.
                </p>
                <p>
                  Sekarang fokus saya film AI: film pendek dengan karakter yang konsisten
                  antar-shot, spec ad, dan video musik. Setiap karya utama saya buat juga
                  breakdown prosesnya, karena menurut saya cara membuatnya sama menariknya
                  dengan hasil akhirnya. Empat submission Chroma Awards Season 2 saya sudah
                  disetujui.
                </p>
                <p>
                  Di sisi engineering saya tetap membangun produk Web3 dan workflow AI
                  agent. Kombinasi itu yang saya bawa: disiplin mekanik, insting builder,
                  dan selera sinema.
                </p>
              </>
            ) : (
              <>
                <p>
                  I&apos;m Ferdy Afrizal, working as Mr SamWeb3. I trained as an automotive
                  technician — vocational competency certificate from Tunas Toyota in 2015 —
                  then moved into Web3 in 2023 and started shipping onchain apps.
                </p>
                <p>
                  Now my focus is AI film: short films with characters who stay consistent
                  across shots, spec ads, and music videos. I publish a process breakdown
                  for each main piece, because how it was made is half the work. Four of my
                  Chroma Awards Season 2 submissions are approved.
                </p>
                <p>
                  On the engineering side I still build Web3 products and AI agent
                  workflows. That mix is the point: mechanical discipline, a builder&apos;s
                  instinct, and a taste for cinema.
                </p>
              </>
            )}
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
                Film
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {filmTools.join(" · ")}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
                Engineering
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {buildTools.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
