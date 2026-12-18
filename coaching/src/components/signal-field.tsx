"use client";

import { useEffect, useRef } from "react";

/** Full-bleed animated signal / trace field — original Cold Apply visual. */
export function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = -Infinity;
    const started = performance.now();

    const draw = (t: number) => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w * 0.72, h * 0.35, 0, w * 0.72, h * 0.35, w * 0.7);
      g.addColorStop(0, "rgba(196, 92, 38, 0.22)");
      g.addColorStop(0.45, "rgba(14, 116, 144, 0.12)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const lines = 7;
      for (let i = 0; i < lines; i++) {
        const baseY = h * (0.18 + i * 0.11);
        const amp = h * (0.018 + (i % 3) * 0.01);
        const speed = 0.55 + i * 0.08;
        const phase = t * speed + i * 1.1;

        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          const y =
            baseY +
            Math.sin(nx * Math.PI * 3.2 + phase) * amp +
            Math.sin(nx * Math.PI * 7.1 - phase * 0.7) * amp * 0.35;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.12 + (i / lines) * 0.28;
        ctx.strokeStyle =
          i % 2 === 0 ? `rgba(232, 140, 90, ${alpha})` : `rgba(56, 189, 248, ${alpha * 0.85})`;
        ctx.lineWidth = 1.25 + (i % 2);
        ctx.stroke();
      }

      // Soft scan pulse
      const pulse = ((t * 0.08) % 1);
      const py = h * pulse;
      const band = ctx.createLinearGradient(0, py - 40, 0, py + 40);
      band.addColorStop(0, "rgba(34, 211, 238, 0)");
      band.addColorStop(0.5, "rgba(34, 211, 238, 0.07)");
      band.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = band;
      ctx.fillRect(0, py - 40, w, 80);
    };

    const tick = (now: number) => {
      if (now - last >= 32) {
        draw(reduced.matches ? 0 : (now - started) / 1000);
        last = now;
      }
      if (!reduced.matches) raf = requestAnimationFrame(tick);
    };

    const restart = () => {
      cancelAnimationFrame(raf);
      last = -Infinity;
      tick(performance.now());
    };

    const resize = new ResizeObserver(() => {
      canvas.width = Math.min(1920, Math.round(canvas.clientWidth * devicePixelRatio));
      canvas.height = Math.min(1400, Math.round(canvas.clientHeight * devicePixelRatio));
      restart();
    });

    resize.observe(canvas);
    reduced.addEventListener("change", restart);

    return () => {
      resize.disconnect();
      reduced.removeEventListener("change", restart);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="signal-field" aria-hidden />;
}
