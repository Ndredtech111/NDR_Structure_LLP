"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Spec = { label: string; value: string | null };

/** Small thin-line icons on a 24×24 grid. */
const I: Record<string, string[]> = {
  land: ["M3 8 L12 4 L21 8 L21 17 L12 21 L3 17 Z", "M3 8 L12 12 L21 8", "M12 12 L12 21"],
  open: ["M12 3 C7 3 5 7 7 10 C4 11 4 15 8 15.5 C10 16.5 14 16.5 16 15.5 C20 15 20 11 17 10 C19 7 17 3 12 3 Z", "M12 15.5 L12 21", "M12 19 L9 16.5"],
  towers: ["M4 21 L4 8 L11 8 L11 21", "M13 21 L13 3 L20 3 L20 21", "M2 21 L22 21", "M7 12 L8 12 M7 16 L8 16", "M16 7 L17 7 M16 11 L17 11 M16 15 L17 15"],
  bed: ["M3 7 L3 19", "M3 15 L21 15 L21 19", "M3 19 L21 19", "M3 15 L3 12 C3 11 4 10.5 5 10.5 L19 10.5 C20 10.5 21 11.5 21 13 L21 15", "M5.5 10.5 L5.5 8.5 C5.5 7.5 6.5 7 7.5 7 L11 7 C12 7 12.5 7.5 12.5 8.5 L12.5 10.5"],
  vent: ["M3 9 L13 9 C16 9 16 5 13.5 5", "M3 13 L17 13 C20 13 20 17 17.5 17", "M3 17 L9 17"],
  club: ["M2.5 9 L12 4 L21.5 9 Z", "M4 21 L20 21", "M6 11.5 L6 18 M10 11.5 L10 18 M14 11.5 L14 18 M18 11.5 L18 18", "M3 18 L21 18"],
  spark: ["M12 3 C12.5 8 14.5 10 20 12 C14.5 14 12.5 16 12 21 C11.5 16 9.5 14 4 12 C9.5 10 11.5 8 12 3 Z"],
  units: ["M4 4 L10 4 L10 10 L4 10 Z", "M14 4 L20 4 L20 10 L14 10 Z", "M4 14 L10 14 L10 20 L4 20 Z", "M14 14 L20 14 L20 20 L14 20 Z"],
  key: ["M8 15 A4 4 0 1 1 8.01 15", "M11 12 L20 3", "M16.5 6.5 L19 9", "M14 9 L16 11"],
  ruler: ["M3 8 L21 8 L21 16 L3 16 Z", "M7 8 L7 12 M11 8 L11 11 M15 8 L15 12 M19 8 L19 11"],
  car: ["M4 16 L4 12 L6.5 7 L17.5 7 L20 12 L20 16 Z", "M4 12 L20 12", "M4 16 L4 18 M20 16 L20 18", "M7.5 14.5 L8.5 14.5 M15.5 14.5 L16.5 14.5"],
  shop: ["M3 9 L5 4 L19 4 L21 9 Z", "M4 9 L4 20 L20 20 L20 9", "M10 20 L10 14 L14 14 L14 20"],
  check: ["M12 3 L20 6 L20 12 C20 16.5 16.5 19.5 12 21 C7.5 19.5 4 16.5 4 12 L4 6 Z", "M8.5 12 L11 14.5 L15.5 9.5"],
};

const MAP: Record<string, keyof typeof I> = {
  "land parcel": "land",
  "open space": "open",
  towers: "towers",
  configurations: "bed",
  "home planning": "vent",
  clubhouse: "club",
  amenities: "spark",
  "total units": "units",
  possession: "key",
  "plot sizes": "ruler",
  "built-up area": "ruler",
  "floor plate": "ruler",
  "parking ratio": "car",
  "shop sizes": "shop",
  "layout approval": "check",
};

function SpecIcon({ label, index }: { label: string; index: number }) {
  const reduce = useReducedMotion();
  const paths = I[MAP[label.toLowerCase()] ?? "spark"];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6 shrink-0 text-gold-dark">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] } },
          }}
        />
      ))}
    </svg>
  );
}

export function SpecList({ specs, tbc }: { specs: Spec[]; tbc: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
      {specs.map((s, i) => (
        <motion.div
          key={s.label}
          className="flex items-center gap-4 py-4"
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={{
            hidden: { opacity: 0, x: -16 },
            show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <SpecIcon label={s.label} index={i} />
          <dt className="text-muted">{s.label}</dt>
          <dd className="ml-auto text-right font-medium">{s.value ?? tbc}</dd>
        </motion.div>
      ))}
    </dl>
  );
}
