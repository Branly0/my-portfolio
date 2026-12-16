"use client";

import { useEffect, useRef } from "react";

type Rocket = { x: number; y: number; vy: number; targetY: number; color: string };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; color: string };

const COLORS = ["#facc15", "#f472b6", "#22d3ee", "#a78bfa", "#4ade80", "#fb923c", "#f87171"];
const LAUNCHES_MS = [0, 380, 760, 1150, 1500, 1900, 2350, 2700]; // when each rocket goes up
const GRAVITY = 0.045;

// A short fireworks show (about 5 seconds) over the whole site, then it removes itself.
export default function Fireworks({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const start = performance.now();
    let last = start;
    let launched = 0;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launch = () => {
      const targetY = h * (0.12 + Math.random() * 0.33);
      const distance = h - targetY;
      rockets.push({
        x: w * (0.15 + Math.random() * 0.7),
        y: h,
        vy: -Math.sqrt(2 * GRAVITY * 1.6 * distance), // just enough speed to reach targetY
        targetY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    const explode = (r: Rocket) => {
      const count = 55 + Math.floor(Math.random() * 25);
      const power = 2.2 + Math.random() * 1.6;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = power * (0.45 + Math.random() * 0.55);
        const life = 55 + Math.random() * 35;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          color: Math.random() < 0.15 ? "#ffffff" : r.color,
        });
      }
    };

    const draw = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.67);
      last = t;
      while (launched < LAUNCHES_MS.length && t - start >= LAUNCHES_MS[launched]) {
        launch();
        launched++;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * dt;
        r.vy += GRAVITY * 1.6 * dt;
        ctx.globalAlpha = 1;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y - r.vy * 3);
        ctx.stroke();
        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.985 ** dt;
        s.vy = s.vy * 0.985 ** dt + GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const fade = s.life / s.maxLife;
        ctx.globalAlpha = fade * (0.7 + Math.random() * 0.3); // slight flicker
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x - s.vx * 2.5, s.y - s.vy * 2.5);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      if (launched === LAUNCHES_MS.length && rockets.length === 0 && sparks.length === 0) {
        onDone();
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [onDone]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 size-full" />;
}
