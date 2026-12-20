"use client";

import { useEffect } from "react";
import { animate, stagger, onScroll } from "animejs";

// Cinematic scroll system (Anime.js onScroll):
// - hero entrance timeline + scroll-synced parallax on title/still
// - aperture dial rotates with scroll through the Films section
// - section headings and rows reveal once on enter
// - footer wordmark rises with scroll
// Fully disabled for prefers-reduced-motion.
export function ScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations: { revert?: () => void }[] = [];
    const observers: { revert?: () => void }[] = [];

    // Hero entrance
    animations.push(
      animate(".anim-hero-title", {
        opacity: [0, 1],
        y: [70, 0],
        duration: 1100,
        ease: "outExpo",
      }),
      animate(".anim-hero-sub", {
        opacity: [0, 1],
        y: [40, 0],
        delay: 180,
        duration: 900,
        ease: "outExpo",
      }),
      animate(".anim-hero-still", {
        opacity: [0, 1],
        scale: [0.94, 1],
        y: [60, 0],
        delay: 260,
        duration: 1200,
        ease: "outExpo",
      }),
      animate(".anim-proof > div", {
        opacity: [0, 1],
        y: [36, 0],
        delay: stagger(110, { start: 520 }),
        duration: 800,
        ease: "outExpo",
      })
    );

    // Hero parallax, synced to scroll
    animations.push(
      animate(".anim-hero-title", {
        x: [0, -110],
        opacity: [1, 0.15],
        ease: "linear",
        autoplay: onScroll({
          target: "#home",
          enter: "start start",
          leave: "end start",
          sync: true,
        }),
      }),
      animate(".anim-hero-still img", {
        y: [-40, 70],
        scale: [1.12, 1.12],
        ease: "linear",
        autoplay: onScroll({
          target: "#home",
          enter: "start start",
          leave: "end start",
          sync: true,
        }),
      })
    );

    // Aperture dial rotates like a focus ring while Films scrolls through
    animations.push(
      animate(".aperture-dial", {
        rotate: [0, 220],
        ease: "linear",
        autoplay: onScroll({
          target: "#films",
          enter: "start end",
          leave: "end start",
          sync: true,
        }),
      })
    );

    // Section reveals, once
    const revealTargets = document.querySelectorAll(
      "main section:not(#home) h2, main section article, .anim-reveal"
    );
    revealTargets.forEach((el) => {
      observers.push(
        onScroll({
          target: el as HTMLElement,
          enter: "start end-=80",
          repeat: false,
          onEnter: () => {
            animations.push(
              animate(el as HTMLElement, {
                opacity: [0, 1],
                y: [46, 0],
                duration: 950,
                ease: "outExpo",
              })
            );
          },
        })
      );
    });

    // Film index rows stagger in
    observers.push(
      onScroll({
        target: "#films",
        enter: "start end-=140",
        repeat: false,
        onEnter: () => {
          animations.push(
            animate(".film-index-scroll li", {
              opacity: [0, 1],
              x: [-42, 0],
              delay: stagger(80),
              duration: 750,
              ease: "outExpo",
            })
          );
        },
      })
    );

    // Footer wordmark rises with scroll
    animations.push(
      animate(".anim-wordmark", {
        y: ["46%", "16%"],
        ease: "linear",
        autoplay: onScroll({
          target: "footer",
          enter: "start end",
          leave: "end end",
          sync: true,
        }),
      })
    );

    return () => {
      observers.forEach((o) => o.revert?.());
      animations.forEach((a) => a.revert?.());
    };
  }, []);

  return null;
}
