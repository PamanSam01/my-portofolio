"use client";

import { useEffect, useState } from "react";

// Intro inside the hero container only: an exploded camera lens,
// drawn in code, assembles layer by layer. When it is whole the iris
// opens, the overlay fades, and the hero (headline, video container
// inside the real lens photo, proof cards) is revealed.
// Runs once per session; click/tap skips.
const PARTS = [
  { id: "mount", label: "MOUNT", x: -190, y: 60 },
  { id: "rear", label: "REAR ELEMENT", x: -120, y: -90 },
  { id: "blades", label: "APERTURE BLADES", x: 0, y: -150 },
  { id: "focus", label: "FOCUS RING", x: 150, y: -80 },
  { id: "front-glass", label: "FRONT ELEMENT", x: 190, y: 50 },
  { id: "front-ring", label: "35MM 1:1.8", x: 90, y: 140 },
] as const;

function PartShape({ id }: { id: (typeof PARTS)[number]["id"] }) {
  switch (id) {
    case "mount":
      return (
        <g>
          <circle r="86" fill="none" stroke="#8a8a86" strokeWidth="10" />
          <circle r="86" fill="none" stroke="#d8d8d2" strokeWidth="2" strokeDasharray="4 10" />
          {[0, 120, 240].map((a) => (
            <rect key={a} x="-7" y="-96" width="14" height="12" rx="2" fill="#b9b9b2" transform={`rotate(${a})`} />
          ))}
        </g>
      );
    case "rear":
      return (
        <g>
          <circle r="70" fill="url(#glassRear)" stroke="#2a2a28" strokeWidth="6" />
          <ellipse cx="-22" cy="-26" rx="26" ry="13" fill="#ffffff" opacity="0.28" transform="rotate(-32)" />
        </g>
      );
    case "blades":
      return (
        <g>
          <circle r="78" fill="#101010" stroke="#333" strokeWidth="3" />
          {Array.from({ length: 9 }).map((_, i) => {
            const a = (i * 40 * Math.PI) / 180;
            return (
              <path
                key={i}
                d={`M ${34 * Math.cos(a)} ${34 * Math.sin(a)} Q ${66 * Math.cos(a + 0.7)} ${66 * Math.sin(a + 0.7)} ${78 * Math.cos(a + 1.15)} ${78 * Math.sin(a + 1.15)} L ${78 * Math.cos(a + 0.55)} ${78 * Math.sin(a + 0.55)} Z`}
                fill="#1d1d1c"
                stroke="#3d3d3a"
                strokeWidth="1"
              />
            );
          })}
          <circle r="33" fill="#050505" />
        </g>
      );
    case "focus":
      return (
        <g>
          <circle r="98" fill="none" stroke="#171716" strokeWidth="26" />
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i * Math.PI) / 36;
            return (
              <line
                key={i}
                x1={86 * Math.cos(a)}
                y1={86 * Math.sin(a)}
                x2={110 * Math.cos(a)}
                y2={110 * Math.sin(a)}
                stroke="#2e2e2c"
                strokeWidth="3"
              />
            );
          })}
          <circle cy="-104" r="4" fill="#e63312" />
        </g>
      );
    case "front-glass":
      return (
        <g>
          <circle r="82" fill="url(#glassFront)" stroke="#262624" strokeWidth="8" />
          <ellipse cx="-30" cy="-38" rx="34" ry="16" fill="#cfe4ff" opacity="0.35" transform="rotate(-34)" />
          <ellipse cx="34" cy="42" rx="22" ry="10" fill="#7a5cff" opacity="0.3" transform="rotate(-34)" />
        </g>
      );
    case "front-ring":
      return (
        <g>
          <circle r="104" fill="none" stroke="#101010" strokeWidth="17" />
          <circle r="104" fill="none" stroke="#3a3a37" strokeWidth="1.5" />
          <defs>
            <path id="ringText" d="M -104 0 A 104 104 0 1 1 104 0 A 104 104 0 1 1 -104 0" />
          </defs>
          <text fill="#e8e8e2" fontSize="13" letterSpacing="4" fontFamily="monospace">
            <textPath href="#ringText" startOffset="12%">
              MR SAMWEB3 · 35mm 1:1.8 · Ø82 ·
            </textPath>
          </text>
        </g>
      );
  }
}

export function LensIntro() {
  const [gone, setGone] = useState(true);
  const [stage, setStage] = useState<"exploded" | "assembled" | "leaving">("exploded");

  useEffect(() => {
    if (sessionStorage.getItem("lens-intro-done")) return;
    setGone(false);
    const timers = [
      setTimeout(() => setStage("assembled"), 300),
      setTimeout(() => {
        sessionStorage.setItem("lens-intro-done", "1");
        setStage("leaving");
      }, 300 + 5 * 260 + 1250),
      setTimeout(() => setGone(true), 300 + 5 * 260 + 1250 + 700),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  const skip = () => {
    sessionStorage.setItem("lens-intro-done", "1");
    setStage("leaving");
    setTimeout(() => setGone(true), 400);
  };

  return (
    <div
      aria-hidden="true"
      onPointerDown={skip}
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#0a0a09] transition-opacity duration-700"
      style={{ opacity: stage === "leaving" ? 0 : 1 }}
    >
      <svg viewBox="-340 -260 680 520" className="h-full max-h-[34rem] w-full">
        <defs>
          <radialGradient id="glassFront" cx="38%" cy="34%" r="80%">
            <stop offset="0%" stopColor="#4d6bff" />
            <stop offset="38%" stopColor="#1b2a6b" />
            <stop offset="72%" stopColor="#0a1030" />
            <stop offset="100%" stopColor="#05070f" />
          </radialGradient>
          <radialGradient id="glassRear" cx="40%" cy="36%" r="80%">
            <stop offset="0%" stopColor="#3d5a8a" />
            <stop offset="55%" stopColor="#14213d" />
            <stop offset="100%" stopColor="#060a14" />
          </radialGradient>
        </defs>
        {PARTS.map((p, i) => (
          <g
            key={p.id}
            style={{
              transform:
                stage === "exploded"
                  ? `translate(${p.x}px, ${p.y}px) scale(0.72)`
                  : "translate(0px, 0px) scale(1)",
              opacity: stage === "exploded" ? 0 : 1,
              transition: `transform 950ms cubic-bezier(0.22,1,0.36,1) ${i * 260}ms, opacity 500ms ease ${i * 260}ms`,
              transformOrigin: "0 0",
            }}
          >
            <PartShape id={p.id} />
          </g>
        ))}
        {PARTS.map((p, i) => (
          <text
            key={`label-${p.id}`}
            x={p.x * 1.35}
            y={p.y * 1.35 + (i % 2 ? 128 : -128)}
            textAnchor="middle"
            fill="#f7f7f4"
            fontSize="13"
            letterSpacing="3"
            fontFamily="monospace"
            style={{
              opacity: stage === "assembled" ? 0.75 : 0,
              transition: `opacity 600ms ease ${i * 260}ms`,
            }}
          >
            {p.label}
          </text>
        ))}
      </svg>
      <span className="absolute bottom-5 right-6 font-mono-label text-[10px] uppercase tracking-[0.22em] text-white/45">
        Skip
      </span>
    </div>
  );
}
