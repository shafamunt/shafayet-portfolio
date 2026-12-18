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

      const g = ctx.createRadialGradient(w * 0.78, h * 0.4, 0, w * 0.78, h * 0.4, w * 0.75);
      g.addColorStop(0, "rgba(224, 122, 69, 0.38)");
      g.addColorStop(0.4, "rgba(14, 116, 144, 0.22)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const lines = 9;
      for (let i = 0; i < lines; i++) {
        const baseY = h * (0.14 + i * 0.095);
        const amp = h * (0.028 + (i % 3) * 0.014);
        const speed = 0.7 + i * 0.09;
        const phase = t * speed + i * 1.1;

        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const nx = x / w;
          const y =
            baseY +
            Math.sin(nx * Math.PI * 3.2 + phase) * amp +
            Math.sin(nx * Math.PI * 7.1 - phase * 0.7) * amp * 0.4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.28 + (i / lines) * 0.45;
        ctx.strokeStyle =
          i % 2 === 0 ? `rgba(240, 150, 100, ${alpha})` : `rgba(56, 189, 248, ${alpha * 0.9})`;
        ctx.lineWidth = 1.6 + (i % 2) * 0.8;
        ctx.stroke();
      }

      // Soft scan pulse
      const pulse = (t * 0.1) % 1;
      const py = h * pulse;
      const band = ctx.createLinearGradient(0, py - 50, 0, py + 50);
      band.addColorStop(0, "rgba(34, 211, 238, 0)");
      band.addColorStop(0.5, "rgba(34, 211, 238, 0.16)");
      band.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = band;
      ctx.fillRect(0, py - 50, w, 100);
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
