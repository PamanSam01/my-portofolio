"use client";

import { useEffect } from "react";
import { animate, stagger, onScroll } from "animejs";

// Cinematic scroll system (Anime.js onScroll):
// - hero entrance timeline + scroll-synced parallax on title/still
// - aperture dial rotates with scroll through the Films section
// - section headings and rows reveal once on enter
// - footer wordmark rises with scroll
// Reduced-motion disables the visual choreography, except the shutter
// click the owner explicitly asked for.
export function ScrollAnimations() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animations: { revert?: () => void }[] = [];
    const observers: { revert?: () => void }[] = [];

    // Hero entrance waits for the lens assembly intro on first visit
    const introDelay = sessionStorage.getItem("lens-intro-done") ? 0 : 2900;
    if (!reducedMotion) {
    // Hero entrance
    animations.push(
      animate(".anim-hero-title", {
        opacity: [0, 1],
        y: [70, 0],
        delay: introDelay,
        duration: 1100,
        ease: "outExpo",
      }),
      animate(".anim-hero-sub", {
        opacity: [0, 1],
        y: [40, 0],
        delay: introDelay + 180,
        duration: 900,
        ease: "outExpo",
      }),
      animate(".anim-proof > div", {
        opacity: [0, 1],
        y: [36, 0],
        delay: stagger(110, { start: introDelay + 520 }),
        duration: 800,
        ease: "outExpo",
      })
    );


    // Camera lens in the hero: focus ring rotates and iris opens
    // while the video container zooms from small/blurred to full/sharp
    const lensScroll = {
      target: "#home",
      enter: "start start",
      leave: "end end",
      sync: true,
    } as const;
    animations.push(
      animate(".hero-lens-photo", {
        rotate: [0, 55],
        ease: "linear",
        autoplay: onScroll({ ...lensScroll }),
      }),
      animate(".hero-lens-stage", {
        scale: [0.22, 1],
        opacity: [0, 1],
        filter: ["blur(14px)", "blur(0px)"],
        ease: "linear",
        autoplay: onScroll({ ...lensScroll }),
      }),
      // Films dial keeps a gentle rotation
      animate(".aperture-dial", {
        rotate: [0, 140],
        ease: "linear",
        autoplay: onScroll({
          target: "#films",
          enter: "end start",
          leave: "start end",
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
          enter: "end-=80 start",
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
        enter: "end-=140 start",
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

    }

    // Shutter sound, synthesized (no audio file): two short mechanical
    // clicks, curtain open then close. Browsers only allow audio after
    // a user gesture, so the context is created/resumed on the first
    // click, keypress or touch; scrolls before that stay silent.
    let audioCtx: AudioContext | null = null;
    const unlockAudio = () => {
      if (!audioCtx) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx?.state === "suspended") void audioCtx.resume();
    };
    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);
    window.addEventListener("touchstart", unlockAudio, { passive: true });
    // Mobile browsers (iOS Safari especially) only unlock audio on
    // touchend/click, not touchstart.
    window.addEventListener("touchend", unlockAudio, { passive: true });
    window.addEventListener("click", unlockAudio, { passive: true });

    // One mechanical curtain strike: a bright noise snap, a low body
    // thump and a short metallic ring, through a compressor so the
    // layers glue together like a real camera body.
    const strike = (ctx: AudioContext, at: number, level: number) => {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 8;
      comp.connect(ctx.destination);

      const noise = (dur: number, type: BiquadFilterType, freq: number, q: number, gainValue: number) => {
        const buffer = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * dur), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = freq;
        filter.Q.value = q;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(gainValue * level, at);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        source.connect(filter).connect(gain).connect(comp);
        source.start(at);
      };

      noise(0.03, "highpass", 1800, 0.7, 0.9); // curtain snap
      noise(0.09, "bandpass", 520, 1.1, 0.75); // mirror/body slap
      noise(0.16, "lowpass", 240, 0.6, 0.6); // low thump tail

      // Metallic ring of the mechanism
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(3150, at);
      osc.frequency.exponentialRampToValueAtTime(2400, at + 0.07);
      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.12 * level, at);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
      osc.connect(oscGain).connect(comp);
      osc.start(at);
      osc.stop(at + 0.1);
    };

    const playShutter = () => {
      unlockAudio();
      if (!audioCtx) return;
      if (audioCtx.state !== "running") {
        // Resume is async; play as soon as the browser allows it.
        void audioCtx.resume().then(() => {
          if (audioCtx?.state === "running") playShutter();
        });
        return;
      }
      const t = audioCtx.currentTime;
      strike(audioCtx, t, 1.0); // first curtain opens
      strike(audioCtx, t + 0.13, 0.8); // second curtain closes
    };

    // Shutter transition: curtains meet and retract once per section
    let shutterBusy = false;
    const fireShutter = () => {
      if (shutterBusy) return;
      shutterBusy = true;
      playShutter();
      // Drive the curtains manually from one progress value: close to
      // the middle, then retract. (Three-value keyframes are unreliable
      // in this anime.js version, which is why the first version was
      // never seen.)
      const curtains = document.querySelectorAll<HTMLElement>(
        ".shutter-curtain-top, .shutter-curtain-bottom"
      );
      const line = document.querySelector<HTMLElement>(".shutter-line");
      const state = { p: 0 };
      animations.push(
        animate(state, {
          p: [0, 1],
          duration: 780,
          ease: "inOutQuad",
          onUpdate: () => {
            const close = Math.sin(state.p * Math.PI);
            curtains.forEach((c) => {
              c.style.transform = `scaleY(${close})`;
            });
            if (line) {
              line.style.transform = `translateY(-50%) scaleX(${close})`;
              line.style.opacity = String(close);
            }
          },
          onComplete: () => {
            shutterBusy = false;
          },
        })
      );
    };
    document
      .querySelectorAll("main section:not(#home)")
      .forEach((el) => {
        observers.push(
          onScroll({
            target: el as HTMLElement,
            enter: "end-=60 start",
            repeat: true,
            onEnter: fireShutter,
          })
        );
      });

    if (!reducedMotion) {
    // Focus pull in About: blur resolves to sharp on enter
    observers.push(
      onScroll({
        target: "#about",
        enter: "end-=120 start",
        repeat: false,
        onEnter: () => {
          animations.push(
            animate(".anim-focus", {
              opacity: [0.25, 1],
              filter: ["blur(14px)", "blur(0px)"],
              duration: 1700,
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
          enter: "end start",
          leave: "end end",
          sync: true,
        }),
      })
    );

    }

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("touchend", unlockAudio);
      window.removeEventListener("click", unlockAudio);
      observers.forEach((o) => o.revert?.());
      animations.forEach((a) => a.revert?.());
    };
  }, []);

  return null;
}
