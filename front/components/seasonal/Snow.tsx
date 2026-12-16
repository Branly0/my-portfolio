"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  sway: number;
  swaySpeed: number;
  alpha: number;
};

// Gentle snow falling over the whole site. Drawn on a single canvas that ignores clicks.
// The number of flakes scales with the screen size (fewer on phones).
export default function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (anywhere: boolean): Flake => {
      const r = 0.8 + Math.random() ** 2 * 2.6;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -r * 2,
        r,
        vy: 0.3 + r * 0.22 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        sway: 0.2 + Math.random() * 0.5,
        swaySpeed: 0.008 + Math.random() * 0.014,
        alpha: 0.35 + Math.random() * 0.5,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 9000));
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(true));
    };

    const draw = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.67); // 1 = one frame at 60fps
      last = t;
      ctx.clearRect(0, 0, w, h);
      // White flakes on the dark theme, soft blue ones on the light theme.
      ctx.fillStyle = document.documentElement.classList.contains("light") ? "#7fa6d1" : "#ffffff";
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += f.swaySpeed * dt;
        f.x += Math.sin(f.phase) * f.sway * dt;
        if (f.y > h + 4) Object.assign(f, makeFlake(false));
        if (f.x < -4) f.x = w + 4;
        else if (f.x > w + 4) f.x = -4;
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw); // browsers pause this automatically in hidden tabs
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 size-full motion-safe:animate-[fade-in_1.2s_ease-out]"
    />
  );
}
