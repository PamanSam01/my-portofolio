"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Scroll-driven DSLR assembly built procedurally in Three.js, inside
// the hero container only. The container starts with the camera
// exploded (grip, shells, top plate, sensor board, mount, glass
// elements spread out); scrolling through the pinned hero assembles
// it part by part, lens last. Once whole, the overlay fades and the
// full hero appears.
const ASSEMBLE_END = 0.55;
const FADE_END = 0.7;

type Part = {
  obj: THREE.Object3D;
  home: THREE.Vector3;
  exploded: THREE.Vector3;
  start: number;
  end: number;
  spin?: number;
};

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function CameraAssembly() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(1);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // No WebGL: skip the intro, show the hero directly.
      setOpacity(0);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.4, 11.5);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8fb4ff, 1.6);
    rim.position.set(-6, 3, -4);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffd9c4, 18, 30);
    fill.position.set(-5, -2, 7);
    scene.add(fill);

    // Procedural leatherette grain for body/grip
    const grainCanvas = document.createElement("canvas");
    grainCanvas.width = grainCanvas.height = 256;
    const gctx = grainCanvas.getContext("2d")!;
    gctx.fillStyle = "#808080";
    gctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 9000; i++) {
      const v = 90 + Math.random() * 90;
      gctx.fillStyle = `rgb(${v},${v},${v})`;
      gctx.beginPath();
      gctx.arc(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2.2, 0, 7);
      gctx.fill();
    }
    const grain = new THREE.CanvasTexture(grainCanvas);
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
    grain.repeat.set(6, 4);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1a1a19, roughness: 0.58, metalness: 0.3, bumpMap: grain, bumpScale: 0.6 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x111110, roughness: 0.95, metalness: 0.05, bumpMap: grain, bumpScale: 1.4 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xb9bcbe, roughness: 0.28, metalness: 0.95 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2b2b2a, roughness: 0.4, metalness: 0.8 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xe63312, roughness: 0.45, metalness: 0.2 });
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.7, metalness: 0.15 });
    const sensorMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4e4a, roughness: 0.12, metalness: 0.4,
      iridescence: 0.9, iridescenceIOR: 1.6,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x16225e, roughness: 0.05, metalness: 0.1,
      transparent: true, opacity: 0.6, iridescence: 1, iridescenceIOR: 1.8,
      clearcoat: 1,
    });

    const lensFadeMats: THREE.Material[] = [];
    const group = new THREE.Group();
    scene.add(group);
    const parts: Part[] = [];
    const add = (
      obj: THREE.Object3D,
      home: [number, number, number],
      exploded: [number, number, number],
      start: number,
      end: number,
      spin = 0
    ) => {
      obj.position.set(...exploded);
      group.add(obj);
      parts.push({
        obj,
        home: new THREE.Vector3(...home),
        exploded: new THREE.Vector3(...exploded),
        start, end, spin,
      });
      return obj;
    };
    const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material) => new THREE.Mesh(geo, mat);

    // Sensor board + sensor (the core everything builds around)
    const board = new THREE.Group();
    board.add(mesh(new RoundedBoxGeometry(1.7, 1.15, 0.08, 3, 0.03), boardMat));
    const chip = mesh(new RoundedBoxGeometry(0.55, 0.4, 0.06, 2, 0.02), darkMetal);
    chip.position.set(-0.4, 0.2, 0.06);
    board.add(chip);
    const sensor = mesh(new THREE.PlaneGeometry(0.92, 0.62), sensorMat);
    sensor.position.z = 0.09;
    board.add(sensor);
    add(board, [0.25, -0.15, 0.18], [0.25, -0.15, -2.2], 0, 0.22);

    // Metal mount ring around the sensor
    const mountRing = new THREE.Group();
    const ring = mesh(new THREE.TorusGeometry(0.92, 0.13, 24, 72), metalMat);
    mountRing.add(ring);
    const throat = mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 64, 1, true), darkMetal);
    throat.rotation.x = Math.PI / 2;
    throat.position.z = -0.12;
    mountRing.add(throat);
    add(mountRing, [0.25, -0.15, 0.62], [0.25, -0.15, 2.4], 0.1, 0.34);
    mountRing.traverse((o) => { if (o instanceof THREE.Mesh) { o.material = (o.material as THREE.Material).clone(); lensFadeMats.push(o.material as THREE.Material); } });

    // Main body shell
    const body = mesh(new RoundedBoxGeometry(4.5, 2.9, 1.05, 5, 0.32), bodyMat);
    add(body, [0, -0.25, -0.25], [0, -0.25, -1.1], 0.22, 0.46);

    // Grip (left) with red stripe
    const grip = new THREE.Group();
    grip.add(mesh(new RoundedBoxGeometry(1.05, 2.75, 1.35, 5, 0.42), gripMat));
    const stripe = mesh(new THREE.TorusGeometry(0.52, 0.035, 10, 40, Math.PI), redMat);
    stripe.position.set(0, 0.95, 0.55);
    stripe.rotation.z = Math.PI;
    grip.add(stripe);
    add(grip, [-2.05, -0.3, 0.05], [-3.6, -0.3, 0.9], 0.3, 0.54);

    // Right shell
    const side = mesh(new RoundedBoxGeometry(0.85, 2.7, 1.1, 5, 0.34), bodyMat);
    add(side, [2.15, -0.3, -0.15], [3.7, -0.3, 0.6], 0.34, 0.58);

    // Prism hump + top plate
    const prism = new THREE.Group();
    const hump = mesh(new THREE.CylinderGeometry(0.62, 1.02, 0.85, 4, 1), bodyMat);
    hump.rotation.y = Math.PI / 4;
    hump.scale.set(1.25, 1, 0.95);
    prism.add(hump);
    const shoe = mesh(new RoundedBoxGeometry(0.55, 0.09, 0.55, 2, 0.03), metalMat);
    shoe.position.y = 0.48;
    prism.add(shoe);
    add(prism, [0.25, 1.55, -0.25], [0.25, 3.0, 0.4], 0.42, 0.64);

    // Mode dial + shutter button
    const dial = new THREE.Group();
    const dialWheel = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 36), darkMetal);
    dial.add(dialWheel);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tooth = mesh(new THREE.BoxGeometry(0.05, 0.2, 0.05), metalMat);
      tooth.position.set(Math.cos(a) * 0.43, 0, Math.sin(a) * 0.43);
      dial.add(tooth);
    }
    add(dial, [1.85, 1.32, -0.25], [3.3, 2.5, 0.8], 0.5, 0.7, Math.PI * 2);

    const shutterBtn = mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.14, 28), metalMat);
    add(shutterBtn, [-1.95, 1.28, 0.1], [-3.3, 2.4, 0.9], 0.54, 0.72);

    // Small real-camera details riding with the body shell
    const details = new THREE.Group();
    const afLamp = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 20),
      new THREE.MeshStandardMaterial({ color: 0x7a1410, roughness: 0.25, emissive: 0x300604 }));
    afLamp.rotation.x = Math.PI / 2; afLamp.position.set(1.55, 0.75, 0.32);
    details.add(afLamp);
    const release = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24), darkMetal);
    release.rotation.x = Math.PI / 2; release.position.set(1.5, -0.15, 0.3);
    details.add(release);
    const topLcd = mesh(new RoundedBoxGeometry(1.15, 0.07, 0.55, 2, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x0d1f16, roughness: 0.2, emissive: 0x06240f }));
    topLcd.position.set(1.35, 1.24, -0.25);
    details.add(topLcd);
    const frontDial = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.16, 28), darkMetal);
    frontDial.rotation.z = Math.PI / 2; frontDial.position.set(-1.62, 0.72, 0.42);
    details.add(frontDial);
    add(details, [0, -0.25, 0], [0, -0.25, -1.1], 0.22, 0.46);

    // Glass elements along the axis, then into the lens barrel
    [0,1,2,3].forEach((i) => {
      const el = mesh(new THREE.SphereGeometry(0.42 - i * 0.045, 40, 24), glassMat);
      el.scale.z = 0.32;
      const rimRing = mesh(new THREE.TorusGeometry(0.42 - i * 0.045, 0.045, 12, 48), darkMetal);
      const holder = new THREE.Group();
      holder.add(el, rimRing);
      add(
        holder,
        [0.25, -0.15, 1.05 + i * 0.34],
        [0.25, -0.15, 3.4 + i * 0.85],
        0.58 + i * 0.06,
        0.82 + i * 0.04
      );
    });

    // Lens barrel with focus/zoom rings
    const barrel = new THREE.Group();
    const tubeMat = bodyMat.clone(); tubeMat.side = THREE.DoubleSide;
    const tube = mesh(new THREE.CylinderGeometry(1.02, 1.06, 1.5, 64, 1, true), tubeMat);
    tube.rotation.x = Math.PI / 2;
    barrel.add(tube);
    [-0.45, 0.25].forEach((z) => {
      const gripRing = mesh(new THREE.TorusGeometry(1.05, 0.09, 14, 64), gripMat);
      gripRing.position.z = z;
      barrel.add(gripRing);
    });
    const frontRing = mesh(new THREE.TorusGeometry(0.98, 0.07, 14, 64), darkMetal);
    frontRing.position.z = 0.75;
    barrel.add(frontRing);
    const engCanvas = document.createElement("canvas");
    engCanvas.width = 1024; engCanvas.height = 64;
    const ectx = engCanvas.getContext("2d")!;
    ectx.fillStyle = "#101010"; ectx.fillRect(0, 0, 1024, 64);
    ectx.fillStyle = "#e8e8e2"; ectx.font = "600 30px monospace";
    ectx.fillText("MR SAMWEB3  35mm 1:1.8  Ø82  ", 10, 42);
    ectx.fillText("MR SAMWEB3  35mm 1:1.8  Ø82  ", 522, 42);
    const engTex = new THREE.CanvasTexture(engCanvas);
    const engBand = mesh(
      new THREE.CylinderGeometry(1.0, 1.0, 0.22, 64, 1, true),
      new THREE.MeshStandardMaterial({ map: engTex, roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide })
    );
    engBand.rotation.x = Math.PI / 2;
    engBand.position.z = 0.62;
    barrel.add(engBand);
    const redDot = mesh(new THREE.SphereGeometry(0.05, 16, 12), redMat);
    redDot.position.set(0, 1.06, 0.6);
    barrel.add(redDot);
    add(barrel, [0.25, -0.15, 1.45], [0.25, -0.15, 5.6], 0.72, 0.95);
    barrel.traverse((o) => { if (o instanceof THREE.Mesh) { o.material = (o.material as THREE.Material).clone(); lensFadeMats.push(o.material as THREE.Material); } });

    // Front element, last piece in
    const frontGlass = new THREE.Group();
    const fg = mesh(new THREE.SphereGeometry(0.8, 48, 28), glassMat);
    fg.scale.z = 0.3;
    frontGlass.add(fg);
    add(frontGlass, [0.25, -0.15, 2.12], [0.25, -0.15, 7.4], 0.88, 1);
    frontGlass.traverse((o) => { if (o instanceof THREE.Mesh) { o.material = (o.material as THREE.Material).clone(); lensFadeMats.push(o.material as THREE.Material); } });
    lensFadeMats.forEach((m) => { m.transparent = true; });

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Keep the exploded spread in frame on narrow screens
      camera.position.z = camera.aspect < 0.7 ? 24 : camera.aspect < 1 ? 19 : 14.5;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    let progress = 0;
    const updateProgress = () => {
      const hero = document.getElementById("home");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      progress = total > 0 ? clamp01(-rect.top / total) : 0;
      const fadeStart = ASSEMBLE_END + (FADE_END - ASSEMBLE_END) * 0.55;
      const bg =
        progress <= fadeStart
          ? 1
          : Math.max(0, 1 - (progress - fadeStart) / (FADE_END - fadeStart));
      setOpacity(bg);
      document.documentElement.style.setProperty("--hero-reveal", String(1 - bg));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    let running = true;
    let smooth = 0;
    const render = () => {
      if (!running) return;
      const heroEl = document.getElementById("home");
      if (heroEl && heroEl.getBoundingClientRect().bottom < 0) {
        requestAnimationFrame(render);
        return;
      }
      // Damped scrub: the assembly lerps toward the scroll target,
      // the physical feel animejs.com uses.
      smooth += (progress - smooth) * 0.075;
      const t = clamp01(smooth / ASSEMBLE_END);
      const stageNow = Math.min(5, Math.floor(t * 6));
      setStage((prev) => (prev === stageNow ? prev : stageNow));
      for (const p of parts) {
        const local = easeInOut(clamp01((t - p.start) / (p.end - p.start)));
        p.obj.position.lerpVectors(p.exploded, p.home, local);
        if (p.spin) p.obj.rotation.y = p.spin * (1 - local);
      }
      // Gentle turn as it assembles, square-on when finished
      group.rotation.y = -0.55 * (1 - t);
      group.rotation.x = 0.18 * (1 - t);
      // After assembly: fly to the hero lens position (right side)
      // and zoom into the lens, handing off to the real lens photo
      // with the video container inside it.
      const fly = easeInOut(clamp01((smooth - ASSEMBLE_END) / (FADE_END - ASSEMBLE_END)));
      let sc = 0.82 + 0.18 * t;
      // Land the camera BEHIND the hero lens: measure the hero lens
      // photo's real screen position and convert to world units, so
      // the camera lens aligns with it at any viewport size.
      const lensEl = document.querySelector(".hero-lens-photo");
      if (lensEl && fly > 0) {
        const lr = lensEl.getBoundingClientRect();
        const mr = mount.getBoundingClientRect();
        // The camera lens sits closer to the viewer than the body
        // (local z 2.12), so measure at that depth or perspective
        // shifts the center point off the hero lens center.
        const lensDepthZ = camera.position.z - 2.12 * 2.25;
        const worldPerPx =
          (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * lensDepthZ) /
          Math.max(1, mr.height);
        // Scale so the camera lens diameter equals the hero lens
        // diameter on this device (measured, not guessed).
        const fitScale = Math.min(2.25, (lr.width * worldPerPx) / (2 * 1.06));
        sc = sc * (1 - fly) + fitScale * fly;
        const targetX =
          (lr.left + lr.width / 2 - (mr.left + mr.width / 2)) * worldPerPx - 0.25 * sc;
        const targetY =
          -((lr.top + lr.height / 2 - (mr.top + mr.height / 2)) * worldPerPx) + 0.15 * sc;
        group.position.x = fly * targetX;
        group.position.y = fly * targetY;
      } else {
        group.position.x = 0;
        group.position.y = 0;
      }
      group.scale.setScalar(sc);
      const lensOpacity = 1 - clamp01((fly - 0.55) / 0.45);
      lensFadeMats.forEach((m) => { m.opacity = lensOpacity; });
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    };
    render();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
      <div
        className="absolute inset-0 bg-[#0a0a09]"
        style={{ opacity }}
      />
      <div ref={mountRef} className="absolute inset-0" />
      <span
        className="absolute bottom-5 left-6 font-mono-label text-[10px] uppercase tracking-[0.28em] text-white/55"
        style={{ opacity }}
      >
        {["01 · Sensor board", "02 · Mount ring", "03 · Body shell", "04 · Prism + dials", "05 · Glass elements", "06 · Lens mounted"][stage]}
      </span>
      <span
        className="absolute bottom-5 right-6 whitespace-nowrap font-mono-label text-[10px] uppercase tracking-[0.28em] text-white/45"
        style={{ opacity }}
      >
        Scroll to assemble
      </span>
    </div>
  );
}
