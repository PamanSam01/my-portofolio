"use client";

import { useEffect, useState } from "react";

// Aperture ring as scroll progress: the further down the page, the
// further the lens stops down (f/1.8 -> f/16) and the iris closes.
// Desktop only, blend-difference so it reads on red, paper and black.
const STOPS = ["1.8", "2.8", "4", "5.6", "8", "11", "16"];

export function ApertureProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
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

  const active = Math.round(progress * (STOPS.length - 1));
  // Iris opening shrinks from r=15 (wide open) to r=4.5 (stopped down).
  const iris = 15 - progress * 10.5;
  const bladeRotate = progress * 50;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-9 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 text-white mix-blend-difference lg:flex"
    >
      <svg viewBox="0 0 40 40" className="h-10 w-10">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <g transform={`rotate(${bladeRotate} 20 20)`}>
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3;
            const x1 = 20 + iris * Math.cos(a);
            const y1 = 20 + iris * Math.sin(a);
            const x2 = 20 + 18.5 * Math.cos(a + 0.9);
            const y2 = 20 + 18.5 * Math.sin(a + 0.9);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.8"
              />
            );
          })}
        </g>
        <circle cx="20" cy="20" r={iris} fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="flex flex-col items-center gap-1.5">
        {STOPS.map((stop, i) => (
          <span
            key={stop}
            className={`font-mono-label text-[10px] leading-none tracking-[0.14em] transition-all duration-300 ${
              i === active ? "scale-110 font-bold opacity-100" : "opacity-35"
            }`}
          >
            f/{stop}
          </span>
        ))}
      </div>
    </div>
  );
}
