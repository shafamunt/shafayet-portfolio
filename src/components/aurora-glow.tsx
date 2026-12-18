"use client";

import { useEffect, useRef } from "react";

const { sin, cos, PI } = Math;

function lipAt(y: number, t: number) {
  const phase = t - y * 0.005;
  const angle = 0.35 + (y - 235) * 0.004 + 0.58 * sin(phase);
  const lip = 636 - 0.00112 * (y - 210) ** 2 + 17 * sin(phase) + 62 * sin(angle);
  return {
    lip,
    outer: lip + (48 + 83 * (1 - cos(angle - 0.65))),
    angle,
  };
}

function drawFrame(ctx: CanvasRenderingContext2D, t: number) {
  const { width, height } = ctx.canvas;
  const i = (t / 24) * 2 * PI + 1.35;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.scale(width / 545, height / 490);
  ctx.translate(-220, 0);

  const crest = 304 + 39 * sin(i - 1);
  const crestLip = lipAt(crest, i).lip;

  const fill = ctx.createLinearGradient(350, 100, 518, -68);
  fill.addColorStop(0, "#829eff");
  fill.addColorStop(0.19, "#a468ff");
  fill.addColorStop(0.35, "#ff69d6");
  fill.addColorStop(0.52, "#ff4559");
  fill.addColorStop(0.82, "#ff8311");
  fill.addColorStop(1, "#ffb02b");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(300 + 28 * sin(i), 0);
  ctx.bezierCurveTo(415, 132, crestLip - 115, crest - 82, crestLip + 1, crest);
  for (let y = crest; y >= -2; y -= 2) {
    ctx.lineTo(lipAt(y, i).lip + 2, y);
  }
  ctx.closePath();
  ctx.fill();

  ctx.setTransform(width / 545, 0, 0, 1, (-220 * width) / 545, 0);

  for (let row = 0; row < height; row++) {
    const y = (row * 490) / height;
    const { lip, outer, angle } = lipAt(y, i);
    const band = outer - lip;
    const bloomBase = Math.max(0, y - 54 - 31 * cos(i));
    const bloom = outer + 0.0025 * bloomBase * bloomBase;
    const shimmer = 0.5 + 0.5 * cos(y * 0.015 - t * 0.78);

    if (y < crest) {
      ctx.globalCompositeOperation = "source-atop";
      const shade = ctx.createLinearGradient(lip - band, 0, lip, 0);
      shade.addColorStop(0, "#b1104a00");
      shade.addColorStop(1, "#82083288");
      ctx.fillStyle = shade;
      ctx.fillRect(lip - band, row, band, 1);
      ctx.globalCompositeOperation = "source-over";
    }

    const ribbon = ctx.createLinearGradient(lip, 0, outer, 0);
    ribbon.addColorStop(0, "#ffda99");
    ribbon.addColorStop(0.12 + 0.07 * sin(angle), `rgb(255,${189 + 43 * shimmer},${125 + 41 * shimmer})`);
    ribbon.addColorStop(0.54, "#ff9180");
    ribbon.addColorStop(1, "#f55ca9");
    ctx.fillStyle = ribbon;
    ctx.fillRect(lip, row, band + 0.5, 1);

    if (bloom > outer) {
      const edge = ctx.createLinearGradient(outer, 0, outer + 120, 0);
      edge.addColorStop(0, "#d23a94");
      edge.addColorStop(0.72, "#953eff");
      edge.addColorStop(1, "#5941fc");
      ctx.fillStyle = edge;
      ctx.fillRect(outer, row, bloom - outer, 1);
    }
  }

  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  const veil = ctx.createLinearGradient(0, 0, 0, height);
  veil.addColorStop(0, "#ff265b55");
  veil.addColorStop(0.36, "#ff663300");
  veil.addColorStop(0.9, "#6224ff77");
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, width, height);

  const pulse = ((t / 10 + 0.28) % 1);
  const px = width * (0.35 + 0.55 * sin(pulse * 2.1));
  const py = height * (pulse * 1.6 - 0.38);
  const glow = ctx.createRadialGradient(px, py, 0, px, py, width * 0.34);
  glow.addColorStop(0, "#ffe7af66");
  glow.addColorStop(1, "#ffb1de00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

/** Animated aurora ribbon — visual language matched to sweintern.dev. */
export function AuroraGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = -Infinity;
    const started = performance.now();

    const tick = (now: number) => {
      if (now - last >= 32) {
        drawFrame(ctx, reduced.matches ? 0 : (now - started) / 1000);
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
      canvas.width = Math.min(1440, Math.round(canvas.clientWidth * devicePixelRatio));
      canvas.height = Math.min(1200, Math.round(canvas.clientHeight * devicePixelRatio));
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

  return <canvas ref={canvasRef} className="landing-glow" aria-hidden />;
}
