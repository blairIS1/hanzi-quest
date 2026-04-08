"use client";
import { useEffect, useRef } from "react";

/** Ink splash effect — replaces confetti for hanzi-quest. Draws ink drops that splatter outward. */
export default function InkSplash({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cx = canvas.width / 2, cy = canvas.height / 2;

    const drops = Array.from({ length: 30 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      return {
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        r: 3 + Math.random() * 8,
        opacity: 0.6 + Math.random() * 0.4,
        color: ["#1a1a1a", "#2d2d2d", "#444", "#ff461f", "#f2be45"][Math.floor(Math.random() * 5)],
        life: 1,
      };
    });

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const d of drops) {
        d.x += d.vx; d.y += d.vy; d.vy += 0.15;
        d.life -= 0.015;
        if (d.life <= 0) continue;
        alive = true;
        ctx.globalAlpha = d.opacity * d.life;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.r, d.r * 0.7, Math.atan2(d.vy, d.vx), 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  if (!active) return null;
  return <canvas ref={ref} className="fixed inset-0 pointer-events-none z-40" />;
}
