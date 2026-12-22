"use client";

import { useEffect, useState } from "react";
import { LENS_SPRITESHEET } from "@/lib/spritesheet";

// Intro inside the hero container only, spritesheet style: a 4x3 sheet
// of the camera lens being assembled (mount -> elements -> aperture
// blades -> body -> front glass -> iris opens), played frame by frame.
// When the last frame lands, the overlay fades and the hero is
// revealed with the video container inside the real lens.
// Once per session; click/tap skips.
const COLS = 4;
const ROWS = 3;
const FRAMES = COLS * ROWS;
const FRAME_MS = 190;

export function LensIntro() {
  const [gone, setGone] = useState(true);
  const [frame, setFrame] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("lens-intro-done")) return;
    setGone(false);
    let f = 0;
    const interval = setInterval(() => {
      f += 1;
      if (f >= FRAMES) {
        clearInterval(interval);
        setFrame(FRAMES - 1);
        setTimeout(() => {
          sessionStorage.setItem("lens-intro-done", "1");
          setLeaving(true);
          setTimeout(() => setGone(true), 700);
        }, 450);
      } else {
        setFrame(f);
      }
    }, FRAME_MS);
    return () => clearInterval(interval);
  }, []);

  if (gone) return null;

  const skip = () => {
    sessionStorage.setItem("lens-intro-done", "1");
    setLeaving(true);
    setTimeout(() => setGone(true), 400);
  };

  const col = frame % COLS;
  const row = Math.floor(frame / COLS);

  return (
    <div
      aria-hidden="true"
      onPointerDown={skip}
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0a09] transition-opacity duration-700"
      style={{ opacity: leaving ? 0 : 1 }}
    >
      <div
        className="aspect-[3/4] h-full max-h-[30rem]"
        style={{
          backgroundImage: `url(${LENS_SPRITESHEET})`,
          backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
          backgroundPosition: `${(col / (COLS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`,
          backgroundRepeat: "no-repeat",
        }}
      />
      <span className="absolute bottom-5 right-6 font-mono-label text-[10px] uppercase tracking-[0.22em] text-white/45">
        Skip
      </span>
    </div>
  );
}
