"use client";
import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

// Adapted from React Bits "Count Up" (reactbits.dev, MIT): counts to a number once it scrolls into view.
export default function CountUp({
  to,
  decimals = 0,
  quiet = false,
}: {
  to: number;
  decimals?: number;
  quiet?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || quiet) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        el.textContent = value.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [decimals, inView, quiet, to]);

  return <span ref={ref}>{to.toFixed(decimals)}</span>;
}
