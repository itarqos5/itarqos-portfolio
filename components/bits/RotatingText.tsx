"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Adapted from React Bits "Rotating Text" (reactbits.dev, MIT): cycles words with a staggered per-letter slide.
export default function RotatingText({
  texts,
  interval = 2400,
  quiet = false,
}: {
  texts: string[];
  interval?: number;
  quiet?: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (quiet) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % texts.length), interval);
    return () => window.clearInterval(id);
  }, [interval, quiet, texts.length]);

  const word = texts[index];
  return (
    <span className="text-rotate">
      <span className="sr-only">{texts.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="text-rotate-word" aria-hidden="true">
          {Array.from(word).map((char, i) => (
            <motion.span
              key={i}
              className="text-rotate-char"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 320, delay: i * 0.018 }}
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
