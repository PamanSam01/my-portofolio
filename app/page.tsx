"use client";

import { FloatingNav } from "@/components/FloatingNav";
import { Hero } from "@/sections/Hero";
import { AiFilm } from "@/sections/AiFilm";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { ApertureProgress } from "@/components/ApertureProgress";
import { ShutterTransition } from "@/components/ShutterTransition";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a09] text-[#f7f7f4]">
      <FloatingNav />
      <ScrollAnimations />
      <ApertureProgress />
      <ShutterTransition />
      <Hero />
      <AiFilm />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
