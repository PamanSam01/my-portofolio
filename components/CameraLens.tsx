"use client";

// Realistic camera lens: metallic barrel, knurled focus ring,
// engraved markings, aperture iris, glass reflection.
export function CameraLens({ prefix }: { prefix: string }) {
  return (
<svg
  aria-hidden="true"
  viewBox="0 0 200 200"
  className="camera-lens pointer-events-none absolute inset-0 h-full w-full"
>
  <defs>
    <radialGradient id={`${prefix}-lens-glass`} cx="38%" cy="32%" r="75%">
      <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.35" />
      <stop offset="45%" stopColor="#0ea5e9" stopOpacity="0.12" />
      <stop offset="100%" stopColor="#020617" stopOpacity="0.55" />
    </radialGradient>
    <radialGradient id={`${prefix}-lens-barrel`} cx="35%" cy="28%" r="85%">
      <stop offset="0%" stopColor="#57534e" />
      <stop offset="38%" stopColor="#292524" />
      <stop offset="72%" stopColor="#0c0a09" />
      <stop offset="100%" stopColor="#1c1917" />
    </radialGradient>
    <linearGradient id={`${prefix}-lens-sheen`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
      <stop offset="35%" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="78%" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.14" />
    </linearGradient>
    <pattern id={`${prefix}-lens-knurl`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="4" height="4" fill="#1c1917" />
      <path d="M0,0 L4,4 M4,0 L0,4" stroke="#44403c" strokeWidth="1.1" />
    </pattern>
    <path id={`${prefix}-lens-text-path`} d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
  </defs>
  {/* barrel */}
  <circle cx="100" cy="100" r="98" fill="url(#${prefix}-lens-barrel)" />
  <circle cx="100" cy="100" r="98" fill="none" stroke="#3f3f3c" strokeWidth="1.2" />
  <circle cx="100" cy="100" r="91" fill="none" stroke="url(#${prefix}-lens-knurl)" strokeWidth="9" />
  <circle cx="100" cy="100" r="95.5" fill="none" stroke="#78716c" strokeOpacity="0.55" strokeWidth="0.8" />
  <circle cx="100" cy="100" r="86.5" fill="none" stroke="#000000" strokeOpacity="0.8" strokeWidth="1.4" />
  {/* knurled focus ring (rotates with scroll) */}
  <g className={`${prefix}-ring`} style={{ transformOrigin: "100px 100px" }}>
    {Array.from({ length: 90 }).map((_, i) => {
      const a = (i * Math.PI) / 45;
      const long = i % 5 === 0;
      const r1 = long ? 86 : 89;
      return (
        <line
          key={i}
          x1={100 + r1 * Math.cos(a)}
          y1={100 + r1 * Math.sin(a)}
          x2={100 + 94 * Math.cos(a)}
          y2={100 + 94 * Math.sin(a)}
          stroke={long ? "#d6d3cd" : "#57534e"}
          strokeWidth={long ? 1.1 : 0.7}
        />
      );
    })}
    <circle cx="100" cy="7" r="2.4" fill="#e63312" />
  </g>
  {/* engraved markings */}
  <text fontSize="6.2" letterSpacing="2.2" fill="#a8a29e" fontFamily="monospace">
    <textPath href={`#${prefix}-lens-text-path`}>
      MR SAMWEB3 · AI FILM LENS · 35MM · 1:1.8 · Ø82 ·
    </textPath>
  </text>
  <circle cx="100" cy="100" r="76" fill="none" stroke="#44403c" strokeWidth="1" />
  {/* aperture iris blades (open with scroll) */}
  <g className={`${prefix}-iris`} style={{ transformOrigin: "100px 100px" }}>
    {Array.from({ length: 9 }).map((_, i) => (
      <path
        key={i}
        d="M100,100 Q118,58 100,28 A72,72 0 0,1 150,48 Q118,66 100,100 Z"
        fill="#0c0a09" fillOpacity="0.92"
        stroke="#57534e"
        strokeWidth="0.8"
        transform={`rotate(${i * 40} 100 100)`}
      />
    ))}
  </g>
  {/* glass */}
  <circle cx="100" cy="100" r="72" fill="url(#${prefix}-lens-glass)" />
  <ellipse cx="72" cy="58" rx="30" ry="13" fill="#ffffff" opacity="0.14" transform="rotate(-32 72 58)" />
  <circle cx="100" cy="100" r="72" fill="none" stroke="#0ea5e9" strokeOpacity="0.35" strokeWidth="1" />
  <circle cx="100" cy="100" r="98" fill="url(#${prefix}-lens-sheen)" />
  <ellipse cx="58" cy="40" rx="42" ry="15" fill="#ffffff" opacity="0.10" transform="rotate(-28 58 40)" />
</svg>
  );
}
