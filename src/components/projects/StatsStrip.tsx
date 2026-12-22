"use client";

import { motion, useReducedMotion } from "framer-motion";

type Stat = { value: string; label: string };

/** Thin-line icons (48×48 grid, 1.25 stroke). Each is a list of path strings drawn in sequence. */
const ICONS: Record<string, string[]> = {
  // plot boundary with survey corners and a compass tick
  acres: [
    "M6 14 L24 6 L42 14 L42 34 L24 42 L6 34 Z",
    "M6 14 L24 22 L42 14",
    "M24 22 L24 42",
  ],
  // tree canopy
  "open space": [
    "M24 5 C14 5 10 13 14 19 C8 21 8 30 16 31 C20 33 28 33 32 31 C40 30 40 21 34 19 C38 13 34 5 24 5 Z",
    "M24 31 L24 43",
    "M24 38 L18 33",
    "M24 36 L30 30",
  ],
  // towers
  towers: [
    "M8 43 L8 15 L22 15 L22 43",
    "M26 43 L26 6 L40 6 L40 43",
    "M4 43 L44 43",
    "M13 21 L17 21 M13 28 L17 28 M13 35 L17 35",
    "M31 12 L35 12 M31 19 L35 19 M31 26 L35 26 M31 33 L35 33",
  ],
  // bed
  "bedroom homes": [
    "M5 14 L5 38",
    "M5 30 L43 30 L43 38",
    "M5 38 L43 38",
    "M5 30 L5 24 C5 22 7 21 9 21 L39 21 C41 21 43 23 43 26 L43 30",
    "M10 21 L10 17 C10 15 12 14 14 14 L21 14 C23 14 24 15 24 17 L24 21",
  ],
  // clubhouse with columns & pediment
  "sq ft clubhouse": [
    "M4 17 L24 6 L44 17 Z",
    "M8 43 L40 43",
    "M10 21 L10 38 M19 21 L19 38 M29 21 L29 38 M38 21 L38 38",
    "M6 38 L42 38",
  ],
  // sparkle / amenities
  amenities: [
    "M24 4 C25 15 29 19 40 24 C29 29 25 33 24 44 C23 33 19 29 8 24 C19 19 23 15 24 4 Z",
    "M38 6 L38 12 M35 9 L41 9",
    "M10 36 L10 41 M7.5 38.5 L12.5 38.5",
  ],
};

function Icon({ name, index }: { name: string; index: number }) {
  const reduce = useReducedMotion();
  const paths = ICONS[name.toLowerCase()] ?? (name.toLowerCase() === "floors" ? ICONS.towers : name.toLowerCase() === "homes" ? ICONS["bedroom homes"] : ICONS.amenities);
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mb-3 h-10 w-10 text-gold"
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: index * 0.12 + i * 0.18, ease: [0.22, 1, 0.36, 1] } },
          }}
        />
      ))}
    </svg>
  );
}

export function StatsStrip({ stats }: { stats: Stat[] }) {
  const reduce = useReducedMotion();
  return (
    <div aria-label="Project at a glance" role="group" className="text-white">
      <dl className="container-x grid grid-cols-2 gap-y-8 py-8 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="flex flex-col border-l border-white/15 pl-5"
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            <Icon name={s.label} index={i} />
            <dt className="order-2 mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-white/55">{s.label}</dt>
            <dd className="font-serif text-4xl text-gold md:text-5xl">{s.value}</dd>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}
