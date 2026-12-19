import React from "react";
import { Github, Youtube, Linkedin, Mail } from "lucide-react";

const XIcon = (props: any) => React.createElement(
  "svg",
  { viewBox: "0 0 24 24", fill: "currentColor", ...props },
  React.createElement("path", {
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
  })
);

export const socials = [
  { label: "YouTube", href: "https://www.youtube.com/@Mrsamweb3", icon: Youtube },
  { label: "X", href: "https://x.com/MrSamweb3", icon: XIcon },
  { label: "GitHub", href: "https://github.com/PamanSam01", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ferdy-afrizal-076a78407/", icon: Linkedin },
  { label: "Email", href: "mailto:mrsamweb3@gmail.com", icon: Mail }
];

export const navItems = ["home", "about", "films", "skills", "credentials", "projects", "contact"];

export type SkillLevel = "CORE" | "ACTIVE" | "EXPLORING";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  num: string;
  kanji: string;
  title: {
    en: string;
    id: string;
  };
  subtitle: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    num: "01",
    kanji: "界面工学",
    title: {
      en: "Frontend Development",
      id: "Frontend Development"
    },
    subtitle: {
      en: "CLIENT ARCHITECTURE",
      id: "ARSITEKTUR KLIEN"
    },
    description: {
      en: "High-performance web apps, responsive interfaces, and production-ready component systems.",
      id: "Aplikasi web berkinerja tinggi, antarmuka responsif, dan sistem komponen siap produksi."
    },
    skills: [
      { name: "React", level: "CORE" },
      { name: "Next.js", level: "CORE" },
      { name: "TypeScript", level: "CORE" },
      { name: "Tailwind CSS", level: "CORE" },
      { name: "GSAP", level: "ACTIVE" },
      { name: "Responsive UI", level: "CORE" }
    ]
  },
  {
    id: "web3",
    num: "02",
    kanji: "分散台帳",
    title: {
      en: "Web3 & Blockchain",
      id: "Web3 & Blockchain"
    },
    subtitle: {
      en: "ON-CHAIN PROTOCOLS",
      id: "PROTOKOL ON-CHAIN"
    },
    description: {
      en: "Decentralized applications, on-chain contract integrations, and multi-ecosystem protocols.",
      id: "Aplikasi terdesentralisasi, integrasi smart contract on-chain, dan protokol multi-ekosistem."
    },
    skills: [
      { name: "Ethereum", level: "CORE" },
      { name: "Solana", level: "ACTIVE" },
      { name: "Aptos", level: "ACTIVE" },
      { name: "Sui", level: "ACTIVE" },
      { name: "Smart Contract Integration", level: "ACTIVE" },
      { name: "dApp Development", level: "CORE" }
    ]
  },
  {
    id: "ai",
    num: "03",
    kanji: "知能自律",
    title: {
      en: "AI Agents & Automation",
      id: "AI Agents & Otomasi"
    },
    subtitle: {
      en: "AUTONOMOUS AGENTS",
      id: "AGEN OTONOM"
    },
    description: {
      en: "Autonomous agentic workflows, LLM orchestration, and intelligent system automation pipelines.",
      id: "Alur kerja agen otonom, orkestrasi LLM, dan otomatisasi sistem cerdas terintegrasi."
    },
    skills: [
      { name: "Python", level: "CORE" },
      { name: "LLM Integration", level: "ACTIVE" },
      { name: "Hermes Agent", level: "EXPLORING" },
      { name: "FastAPI", level: "ACTIVE" },
      { name: "Agent Workflows", level: "ACTIVE" },
      { name: "AI Automation", level: "ACTIVE" }
    ]
  },
  {
    id: "backend",
    num: "04",
    kanji: "基盤構造",
    title: {
      en: "Backend & Infrastructure",
      id: "Backend & Infrastruktur"
    },
    subtitle: {
      en: "SERVER & CLOUD OPS",
      id: "SERVER & OPERASI CLOUD"
    },
    description: {
      en: "Reliable REST APIs, relational databases, Linux server management, and cloud deployments.",
      id: "REST API andal, database relasional, manajemen server Linux, dan implementasi cloud."
    },
    skills: [
      { name: "Python", level: "CORE" },
      { name: "FastAPI", level: "ACTIVE" },
      { name: "PostgreSQL", level: "ACTIVE" },
      { name: "REST API", level: "CORE" },
      { name: "Linux", level: "ACTIVE" },
      { name: "VPS & Deployment", level: "ACTIVE" }
    ]
  },
  {
    id: "creative",
    num: "05",
    kanji: "視覚表現",
    title: {
      en: "Creative Technology",
      id: "Teknologi Kreatif"
    },
    subtitle: {
      en: "MOTION & 3D DESIGN",
      id: "DESAIN GERAK & 3D"
    },
    description: {
      en: "Cinematic visual design, 3D WebGL experiences, choreographed transitions, and AI prototyping.",
      id: "Desain visual sinematik, pengalaman 3D WebGL, koreografi transisi, dan prototyping AI."
    },
    skills: [
      { name: "GSAP", level: "ACTIVE" },
      { name: "Motion Design", level: "ACTIVE" },
      { name: "Three.js", level: "ACTIVE" },
      { name: "Interactive Experiences", level: "CORE" },
      { name: "AI-assisted Development", level: "ACTIVE" }
    ]
  }
];

export const skills = skillCategories;

export const projects = [
  {
    id: "chogram",
    title: "Chogram",
    category: "Web3",
    tagline: {
      en: "Chog Broadcast Studio • Remotion Video Engine on Monad",
      id: "Chog Broadcast Studio • Mesin Video Remotion di Monad",
    },
    tags: {
      en: ["MONAD", "REMOTION", "CHOG NFT", "REACT", "CREATIVE TECH"],
      id: ["MONAD", "REMOTION", "CHOG NFT", "REACT", "TEKNOLOGI KREATIF"],
    },
    description: {
      en: "A broadcast video production studio on Monad. Your Chog Genesis NFT is the lead actor—traits drive the character rig, rarity determines rank HUD, and live $CHOG DEX data dynamically powers video edits with five Remotion templates exported as ready-to-air MP4.",
      id: "Studio produksi video siaran di Monad. NFT Chog Genesis bertindak sebagai aktor utama—sifat menggerakkan rig karakter, kelangkaan menentukan HUD, dan data DEX $CHOG menggerakkan editan video dengan lima template Remotion siap ekspor MP4.",
    },
    features: {
      en: [
        "Chog Genesis NFT casting & generative video rig",
        "5 programmatic Remotion video broadcast templates",
        "Live $CHOG DEX pricing & onchain telemetry integration",
      ],
      id: [
        "Casting NFT Chog Genesis & rig video generatif",
        "5 template siaran video terprogram Remotion",
        "Integrasi harga $CHOG DEX & telemetri onchain realtime",
      ],
    },
    url: "https://chogram.vercel.app/",
    previewImage: "/images/projects/chogram.png",
    status: "LIVE ON MONAD",
    year: "2026",
  },
  {
    id: "tamasave",
    title: "TamaSave",
    category: "Web3",
    tagline: {
      en: "Gamified Web3 Savings with Ritual Network • Built by Mr SamWeb3",
      id: "Tabungan Web3 Tergamifikasi dengan Ritual Network • Karya Mr SamWeb3",
    },
    tags: {
      en: ["RITUAL NETWORK", "RITUAL SCHEDULER", "GAMIFIED DEFI", "NEXT.JS", "SMART CONTRACTS"],
      id: ["RITUAL NETWORK", "RITUAL SCHEDULER", "DEFI GAME", "NEXT.JS", "SMART CONTRACT"],
    },
    description: {
      en: "Turn savings goals into living digital pets on Ritual Chain. TamaSave uses Ritual Scheduler to automate recurring deposit cadences without needing active app sessions, while virtual pets evolve on-chain through emotional stages (Egg, Baby, Teen, Adult, Legendary).",
      id: "Ubah target tabungan menjadi hewan peliharaan digital hidup di Ritual Chain. TamaSave memanfaatkan Ritual Scheduler untuk mengotomasi setoran berulang tanpa perlu membuka aplikasi, sementara hewan virtual berevolusi di on-chain (Egg, Baby, Teen, Adult, Legendary).",
    },
    features: {
      en: [
        "Ritual Scheduler automated deposits without active app sessions",
        "On-chain pet evolution mechanics tied to savings milestones",
        "Custom goal configuration: token, target, amount, and cadence",
      ],
      id: [
        "Setoran otomatis Ritual Scheduler tanpa sesi aplikasi aktif",
        "Mekanisme evolusi hewan peliharaan onchain sesuai target",
        "Konfigurasi target fleksibel: token, target, nominal, dan frekuensi",
      ],
    },
    url: "https://tamasave.vercel.app/",
    previewImage: "/images/projects/tamasave.png",
    status: "LIVE ON RITUAL",
    year: "2026",
  },
  {
    id: "prooffolio",
    title: "ProofFolio",
    category: "Web3",
    tagline: {
      en: "Verifiable Professional Identity on Sui & Walrus",
      id: "Identitas Profesional Terverifikasi di Sui & Walrus",
    },
    tags: {
      en: ["SUI BLOCKCHAIN", "WALRUS STORAGE", "MOVE CONTRACTS", "CREDENTIALS", "TYPESCRIPT"],
      id: ["SUI BLOCKCHAIN", "PENYIMPANAN WALRUS", "KONTRAK MOVE", "KREDENSIAL", "TYPESCRIPT"],
    },
    description: {
      en: "Decentralized trust infrastructure to issue, store, and query verifiable professional credentials on Sui blockchain and Walrus storage. Eliminates forgeable PDF resumes through cryptographically signed proofs, immutable onchain reputation weight, and deterministic talent discovery.",
      id: "Infrastruktur reputasi desentralisasi untuk menerbitkan, menyimpan, dan memvalidasi kredensial profesional terverifikasi di blockchain Sui dan Walrus. Menggantikan resume PDF yang mudah dipalsukan dengan bukti bertanda tangan kriptografis dan reputasi onchain yang abadi.",
    },
    features: {
      en: [
        "Cryptographically signed professional passport on Sui",
        "Decentralized credential persistence secured by Walrus storage",
        "Deterministic talent discovery graph for verified employers",
      ],
      id: [
        "Paspor profesional bertanda tangan kriptografis di Sui",
        "Penyimpanan kredensial terdesentralisasi diamankan Walrus",
        "Graf penemuan talenta terpercaya untuk perekrut profesional",
      ],
    },
    url: "https://prooffolio-ten.vercel.app/",
    previewImage: "/images/projects/prooffolio.png",
    status: "LIVE ON SUI",
    year: "2026",
  },
];

export const aiFilms = [
  {
    id: "the-last-tuner",
    title: "THE LAST TUNER",
    category: { en: "Sci-Fi Short Film • 2:03", id: "Film Pendek Sci-Fi • 2:03" },
    venue: "Chroma Awards Season 2",
    status: { en: "Approved submission", id: "Submission disetujui" },
    description: {
      en: "Character-locked AI short film entered in the Film & TV category, paired with a behind-the-scenes breakdown of the production process.",
      id: "Film pendek AI dengan karakter terkunci untuk kategori Film & TV, dilengkapi breakdown behind-the-scenes proses produksinya.",
    },
    tags: ["AI FILM", "CHROMA AWARDS", "CHARACTER LOCK", "BTS BREAKDOWN"],
    url: "https://www.youtube.com/watch?v=6U7qCs5gvD4",
    btsUrl: "https://www.youtube.com/watch?v=PcxMN6Se_Zg",
    kanji: "映",
  },
  {
    id: "silentia",
    title: "SILENTIA",
    subtitle: "Turn Down the World",
    category: { en: "Luxury Spec Ad • 0:31 • 2K", id: "Spec Ad Mewah • 0:31 • 2K" },
    venue: "Chroma Awards Season 2",
    status: { en: "Approved submission", id: "Submission disetujui" },
    description: {
      en: "Luxury spec commercial built around a single sonic idea: turning the volume of the world down. Entered in the Ad category with its own making-of breakdown.",
      id: "Spec commercial mewah yang dibangun dari satu ide sonik: menurunkan volume dunia. Masuk kategori Ad dengan breakdown making-of tersendiri.",
    },
    tags: ["SPEC AD", "CHROMA AWARDS", "SOUND DESIGN", "MAKING OF"],
    url: "https://www.youtube.com/watch?v=JpFpe-Z6mdk",
    btsUrl: "https://www.youtube.com/watch?v=6HY31sObCv0",
    kanji: "静",
  },
{
    id: "galaxy-noodle",
    title: "GALAXY NOODLE",
    subtitle: "은하수 라면",
    category: { en: "AI Music Video • 1:31", id: "Video Musik AI • 1:31" },
    venue: "YouTube • Mr SamWeb3",
    status: { en: "Latest release", id: "Rilisan terbaru" },
    description: {
      en: "Original Korean-English electro-pop music video — a neon bowl of noodles served somewhere between Seoul and the Milky Way.",
      id: "Video musik electro-pop Korea-Inggris orisinal — semangkuk mi neon yang disajikan di antara Seoul dan Bima Sakti.",
    },
    tags: ["MUSIC VIDEO", "ELECTRO-POP", "KOREAN-ENGLISH", "ORIGINAL SONG"],
    url: "https://www.youtube.com/watch?v=2iAlXweUdR0",
    kanji: "麺",
  },
  {
    id: "ashes-of-kowloon",
    title: "ASHES OF KOWLOON",
    subtitle: "Brothers Blade",
    category: { en: "AI Action Microdrama • 0:58", id: "Mikrodrama Aksi AI • 0:58" },
    venue: "HappyWan + ElevenLabs",
    status: { en: "Published work", id: "Karya terpublikasi" },
    description: {
      en: "A blade-and-brotherhood action microdrama set in the neon alleys of Kowloon, voiced with ElevenLabs.",
      id: "Mikrodrama aksi pedang dan persaudaraan di gang neon Kowloon, dengan suara dari ElevenLabs.",
    },
    tags: ["MICRODRAMA", "ACTION", "HAPPYWAN", "ELEVENLABS"],
    url: "https://www.youtube.com/watch?v=xzPRSOXhw1M",
    kanji: "刃",
  },
  {
    id: "grand-heist-mr-biscuit",
    title: "THE GRAND HEIST OF MR. BISCUIT",
    category: { en: "35mm AI Heist Comedy • 0:45", id: "Komedi Heist AI 35mm • 0:45" },
    venue: "Topview × HappyWan Challenge",
    status: { en: "Challenge entry", id: "Entry challenge" },
    description: {
      en: "A 35mm-styled heist comedy in miniature: one very serious biscuit, one very ambitious robbery.",
      id: "Komedi heist bergaya 35mm dalam skala mini: satu biskuit yang sangat serius, satu perampokan yang sangat ambisius.",
    },
    tags: ["HEIST COMEDY", "35MM", "TOPVIEW", "HAPPYWAN"],
    url: "https://www.youtube.com/watch?v=VLVqZhaMpus",
    kanji: "盗",
  },
  {
    id: "gravitys-day-off",
    title: "GRAVITY'S DAY OFF",
    category: { en: "AI Micro Film • 5 Seconds", id: "Film Mikro AI • 5 Detik" },
    venue: "PicLumen × HappyWan Challenge",
    status: { en: "Challenge entry", id: "Entry challenge" },
    description: {
      en: "One impossible moment that feels real: glowing rain falls upward while a puddle turns into a starry sky under a red umbrella.",
      id: "Satu momen mustahil yang terasa nyata: hujan bercahaya naik ke atas sementara genangan berubah jadi langit berbintang di bawah payung merah.",
    },
    tags: ["HAPPYWAN", "PICLUMEN", "MICRO FILM", "ONE SHOT"],
    url: "https://www.youtube.com/@Mrsamweb3",
    kanji: "雨",
  },
];

export const timeline = [
  {
    year: "2015",
    title: { en: "AUTOMOTIVE VOCATIONAL COMPETENCY", id: "UJI KOMPETENSI KEJURUAN OTOMOTIF" },
    body: {
      en: "Passed industrial vocational competency assessment in automotive engineering organized by Tunas Toyota and SMK Mahardhika, establishing foundational discipline in mechanical precision, electrical diagnostics, and methodical problem-solving.",
      id: "Menyelesaikan uji kompetensi kejuruan industri bidang otomotif oleh Tunas Toyota dan SMK Mahardhika, membentuk disiplin presisi mekanikal, diagnostik kelistrikan, dan pemecahan masalah metodis."
    }
  },
  {
    year: "2023 — 2024",
    title: { en: "WEB3 ECOSYSTEM EXPLORATION", id: "EKSPLORASI EKOSISTEM WEB3" },
    body: {
      en: "Entered the decentralized frontier through community immersion, onchain governance, testnet participation, and exploring how blockchain redefines digital ownership and identity.",
      id: "Memasuki dunia desentralisasi melalui partisipasi komunitas, tata kelola onchain, keterlibatan testnet, dan mempelajari bagaimana blockchain meredefinisi kepemilikan serta identitas digital."
    }
  },
  {
    year: "2024 — 2025",
    title: { en: "ONCHAIN BUILDER & TACTILE FRONTEND", id: "ONCHAIN BUILDER & UI TAKTIS" },
    body: {
      en: "Transitioned from observer to active builder: crafting tactile, high-performance web frontends and dApp interfaces across Ethereum, Solana, Aptos, and Sui networks.",
      id: "Beralih dari pengamat menjadi pembuat aktif: merancang antarmuka web taktis berkinerja tinggi dan dApp di jaringan Ethereum, Solana, Aptos, dan Sui."
    }
  },
  {
    year: "2025",
    title: { en: "AI & AUTOMATION EXPLORATION", id: "EKSPLORASI AI & OTOMASI SISTEM" },
    body: {
      en: "Expanded beyond frontend engineering into Python backend services, FastAPI microservices, workflow automation, and LLM integrations to maximize solo builder leverage.",
      id: "Melangkah melampaui rekayasa frontend menuju layanan backend Python, layanan mikro FastAPI, otomasi alur kerja, dan integrasi LLM untuk memperbesar daya cipta mandiri."
    }
  },
  {
    year: "2026",
    title: { en: "AI AGENT DEVELOPMENT & #JUARAVIBECODING", id: "PENGEMBANGAN AI AGENT & #JUARAVIBECODING" },
    body: {
      en: "Developing autonomous AI agent workflows (Hermes Agent) and actively participating in Google Developer Groups' #JuaraVibeCoding, building intelligent conversational experiences.",
      id: "Mengembangkan alur kerja agen AI otonom (Hermes Agent) dan berpartisipasi aktif dalam #JuaraVibeCoding Google Developer Groups, merakit pengalaman cerdas berbasis percakapan."
    }
  }
];


