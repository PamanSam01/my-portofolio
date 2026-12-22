"use client";

import { useEffect, useState } from "react";
import { LENS_SPRITESHEET } from "@/lib/spritesheet";

// Scroll-driven intro inside the hero container: the container starts
// empty except for the camera lens being assembled, spritesheet frame
// by frame, as the visitor scrolls through the pinned hero. Once the
// lens is fully assembled (last frame), the overlay fades and the
// full hero appears: headline, real lens with the video container
// inside it, proof cards.
const COLS = 3;
const ROWS = 4;
const FRAMES = COLS * ROWS;
// Assembly occupies the first 55% of the pinned hero scroll, then the
// overlay fades out over the next 15%.
const ASSEMBLE_END = 0.55;
const FADE_END = 0.7;

export function LensIntro() {
  const [frame, setFrame] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const hero = document.getElementById("home");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setFrame(Math.min(FRAMES - 1, Math.floor((progress / ASSEMBLE_END) * FRAMES)));
      setOpacity(
        progress <= ASSEMBLE_END
          ? 1
          : Math.max(0, 1 - (progress - ASSEMBLE_END) / (FADE_END - ASSEMBLE_END))
      );
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const col = frame % COLS;
  const row = Math.floor(frame / COLS);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0a09]"
      style={{ opacity, pointerEvents: opacity > 0.05 ? "auto" : "none" }}
    >
      <div
        className="aspect-[16/9] w-full max-w-[52rem]"
        style={{
          backgroundImage: `url(${LENS_SPRITESHEET})`,
          backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
          backgroundPosition: `${(col / (COLS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`,
          backgroundRepeat: "no-repeat",
        }}
      />
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono-label text-[10px] uppercase tracking-[0.28em] text-white/45">
        Scroll to assemble
      </span>
    </div>
  );
}
