"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Thin-line icons on a 48×48 grid; each entry is a list of strokes drawn in sequence. */
export const NUM_ICONS = {
  shield: ["M24 5 L8 11 V23 C8 33 15 40 24 43 C33 40 40 33 40 23 V11 Z", "M16 24 L22 30 L33 18"],
  eye: ["M3 24 C9 13 16 9 24 9 C32 9 39 13 45 24 C39 35 32 39 24 39 C16 39 9 35 3 24 Z", "M17 24 A7 7 0 1 0 31 24 A7 7 0 1 0 17 24 Z", "M24 21 V24"],
  heart: ["M24 41 C10 31 6 24 6 17 C6 11 10 7 15 7 C19 7 22 9 24 13 C26 9 29 7 33 7 C38 7 42 11 42 17 C42 24 38 31 24 41 Z"],
  search: ["M6 21 A15 15 0 1 0 36 21 A15 15 0 1 0 6 21 Z", "M32 32 L43 43", "M14 21 L19 26 L28 16"],
  chat: ["M6 10 H42 V32 H20 L11 41 V32 H6 Z", "M14 18 H34 M14 25 H27"],
  list: ["M12 8 H36 V43 H12 Z", "M19 5 H29 V11 H19 Z", "M18 20 H30 M18 27 H30 M18 34 H25"],
  pin: ["M24 43 C14 31 10 25 10 19 A14 14 0 0 1 38 19 C38 25 34 31 24 43 Z", "M18 19 A6 6 0 1 0 30 19 A6 6 0 1 0 18 19 Z"],
  doc: ["M11 5 H29 L37 13 V43 H11 Z", "M29 5 V13 H37", "M17 28 L22 33 L31 22"],
  key: ["M7 30 A9 9 0 1 0 25 30 A9 9 0 1 0 7 30 Z", "M23 24 L42 8", "M36 14 L40 18", "M30 19 L33 22"],
  train: ["M10 8 H38 V32 C38 36 35 38 32 38 H16 C13 38 10 36 10 32 Z", "M10 22 H38", "M16 43 L20 38 M32 43 L28 38", "M17 29 H17.5 M30.5 29 H31"],
  building: ["M8 43 V10 L28 5 V43", "M28 18 L40 21 V43", "M4 43 H44", "M14 16 H20 M14 24 H20 M14 32 H20"],
  compass: ["M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z", "M31 17 L27 27 L17 31 L21 21 Z"],
  leaf: ["M8 40 C6 22 18 8 40 6 C42 28 30 40 8 40 Z", "M8 40 L28 20"],
  wind: ["M4 18 H30 C36 18 36 8 30 8 C27 8 25 10 25 12", "M4 27 H38 C44 27 44 37 38 37 C35 37 33 35 33 33", "M4 36 H18"],
  home: ["M6 22 L24 6 L42 22", "M10 20 V42 H38 V20", "M20 42 V30 H28 V42"],
} as const;

export type NumIconName = keyof typeof NUM_ICONS;

/** Animated thin-line icon that replaces a decorative number; draws itself when scrolled into view. */
export default function NumIcon({ name, delay = 0, className = "h-11 w-11" }: { name: NumIconName; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`text-gold ${className}`}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      {NUM_ICONS[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: delay + i * 0.18, ease: [0.22, 1, 0.36, 1] } },
          }}
        />
      ))}
    </motion.svg>
  );
}
