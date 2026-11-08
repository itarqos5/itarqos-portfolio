"use client";
import { useEffect, useRef } from "react";

// Adapted from React Bits "Click Spark" (reactbits.dev, MIT): square, pixel-style sparks on every click.
const COLORS = ["#8bd2f3", "#edf5fc", "#f2c46d"];
const COUNT = 8;
const RADIUS = 34;
const DURATION = 480;

type Burst = { x: number; y: number; start: number; angles: number[]; colors: string[] };

export default function ClickSpark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bursts: Burst[] = [];
    let raf = 0;
    let ratio = 1;

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
    };

    const draw = (now: number) => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const t = (now - b.start) / DURATION;
        if (t >= 1) {
          bursts.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - t, 3);
        const size = Math.max(1, Math.round(6 * (1 - t)));
        b.angles.forEach((angle, j) => {
          const distance = eased * RADIUS;
          const x = b.x + Math.cos(angle) * distance;
          const y = b.y + Math.sin(angle) * distance + 18 * t * t;
          ctx.fillStyle = b.colors[j];
          ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
        });
      }
      raf = bursts.length ? requestAnimationFrame(draw) : 0;
    };

    const onClick = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const offset = Math.random() * Math.PI;
      bursts.push({
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        angles: Array.from({ length: COUNT }, (_, i) => offset + (i * 2 * Math.PI) / COUNT),
        colors: Array.from({ length: COUNT }, () => COLORS[Math.floor(Math.random() * COLORS.length)]),
      });
      if (bursts.length > 24) bursts.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="click-spark" aria-hidden="true" />;
}
