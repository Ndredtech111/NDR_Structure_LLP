"use client";

import { motion, useReducedMotion } from "framer-motion";

export type SpecGroup = { group: string; items: { title: string; text: string; icon: string }[] };

/** Thin-line icons, 24×24 grid. */
const I: Record<string, string[]> = {
  frame: ["M4 4 L20 4 L20 18 L4 18 Z", "M4 9 L20 9 M4 13.5 L20 13.5 M9.5 4 L9.5 18 M14.5 4 L14.5 18", "M3 21 C4.5 19.5 5.5 22.5 7 21 C8.5 19.5 9.5 22.5 11 21 C12.5 19.5 13.5 22.5 15 21 C16.5 19.5 17.5 22.5 19 21"],
  formwork: ["M4 9 L10 9 L10 21 L4 21 Z", "M14 9 L20 9 L20 21 L14 21 Z", "M7 9 L7 4 M17 9 L17 4", "M5 4 L9 4 M15 4 L19 4"],
  height: ["M4 4 L20 4", "M4 20 L20 20", "M12 6 L12 18", "M9.5 8.5 L12 6 L14.5 8.5 M9.5 15.5 L12 18 L14.5 15.5"],
  door: ["M6 3 L18 3 L18 21 L6 21 Z", "M9 6.5 L15 6.5 L15 11 L9 11 Z", "M14.5 15 L14.5 16"],
  window: ["M4 4 L20 4 L20 20 L4 20 Z", "M12 4 L12 20", "M7 8 L9.5 8 M14.5 8 L17 8"],
  floor: ["M3 8 L12 4 L21 8 L12 12 Z", "M3 12 L12 16 L21 12", "M3 16 L12 20 L21 16"],
  wood: ["M4 5 L20 5 L20 19 L4 19 Z", "M4 9 L20 9 M4 14 L20 14 M12 5 L12 9 M8 9 L8 14 M16 9 L16 14 M12 14 L12 19"],
  sanitary: ["M5 10 L19 10 C19 15 16 18 12 18 C8 18 5 15 5 10 Z", "M9 18 L8 21 M15 18 L16 21", "M8 10 L8 6 C8 4.5 9 4 10 4 L14 4"],
  bolt: ["M13 3 L5 13.5 L11 13.5 L10 21 L19 9.5 L13 9.5 Z"],
  wiring: ["M3 12 C6 6 9 6 12 12 C15 18 18 18 21 12", "M3 16 L5 16 M19 8 L21 8"],
  switch: ["M5 3 L19 3 L19 21 L5 21 Z", "M9 8 L15 8 L15 16 L9 16 Z", "M12 8 L12 12"],
  generator: ["M3 7 L21 7 L21 17 L3 17 Z", "M6 10 L11 10 M6 14 L11 14", "M15 9 L13.5 12 L16.5 12 L15 15", "M6 17 L6 20 M18 17 L18 20"],
  plug: ["M8 3 L8 8 M16 3 L16 8", "M5 8 L19 8 L19 11 C19 14.5 16 16 12 16 C8 16 5 14.5 5 11 Z", "M12 16 L12 21"],
  cctv: ["M3 9 L16 6 L18 12 L5 15 Z", "M18 9 L21 8.5", "M10 14 L11 18 L8 18"],
  intercom: ["M7 3 L17 3 L17 21 L7 21 Z", "M10 7 L14 7 M10 10 L14 10", "M12 17.5 A1.5 1.5 0 1 1 12.01 17.5"],
  alarm: ["M12 8 A5 5 0 1 1 11.99 8", "M12 11 A2 2 0 1 1 11.99 11", "M12 2.5 L12 4 M4.5 5.5 L5.7 6.7 M19.5 5.5 L18.3 6.7"],
  phone: ["M7 2.5 L17 2.5 L17 21.5 L7 21.5 Z", "M9.5 9 L11.5 11 L15 7", "M11 18 L13 18"],
  fire: ["M8 10 L12 10 L12 21 L8 21 Z", "M9 10 L9 7.5 L13 5.5 L18 5.5", "M15 8 L16.5 9 M15 11 L17 11.5"],
  stp: ["M12 3 L12 8 M9.5 5.5 L14.5 5.5", "M5 10 L19 10 L19 19 L5 19 Z", "M5 14 C8 12 10 16 12 14 C14 12 16 16 19 14"],
  recycle: ["M5 11 C5 7 8 5 12 5 C14 5 15.5 5.7 17 7 M17 7 L17 3.5 M17 7 L13.5 7", "M19 13 C19 17 16 19 12 19 C10 19 8.5 18.3 7 17 M7 17 L7 20.5 M7 17 L10.5 17"],
  wall: ["M3 5 L21 5 L21 19 L3 19 Z", "M3 9.7 L21 9.7 M3 14.3 L21 14.3", "M9 5 L9 9.7 M15 9.7 L15 14.3 M9 14.3 L9 19"],
  plaster: ["M4 4 L17 4 L17 9 L4 9 Z", "M17 6.5 L20 6.5 L20 12 L11 12 L11 14", "M9.5 14 L12.5 14 L12.5 21 L9.5 21 Z"],
  tiles: ["M4 4 L20 4 L20 20 L4 20 Z", "M12 4 L12 20 M4 12 L20 12", "M7 7 L9 7 M15 15 L17 15"],
  kitchen: ["M3 11 L21 11 L21 20 L3 20 Z", "M3 15.5 L21 15.5", "M7 11 L7 7.5 C7 6 8 5.5 9 5.5 L11 5.5 M9 5.5 L9 7", "M14 8 L18 8 M14 11 L14 9.5 M18 11 L18 9.5"],
  lift: ["M5 3 L19 3 L19 21 L5 21 Z", "M12 3 L12 21", "M8 9.5 L9.5 7.5 L11 9.5 M13 14.5 L14.5 16.5 L16 14.5"],
  pipe: ["M3 8 L14 8 L14 4 L18 4 L18 12 L10 12 L10 17 L21 17", "M3 5.5 L3 10.5 M21 14.5 L21 19.5"],
  tank: ["M5 8 L19 8 L19 20 L5 20 Z", "M5 8 C5 5 8 4 12 4 C16 4 19 5 19 8", "M5 14 C8 12 10 16 12 14 C14 12 16 16 19 14"],
  rain: ["M7 15 C4.5 15 3.5 13 4 11.5 C4.5 9.5 6.5 9 7.5 9.5 C8 6.5 10 5 12.5 5 C15.5 5 17 7 17 9 C19 9 20.5 10.5 20 12.5 C19.7 14 18.5 15 17 15 Z", "M8 18 L7 20 M12 18 L11 20 M16 18 L15 20"],
};

function Icon({ name }: { name: string }) {
  const paths = I[name] ?? I.frame;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-10 w-10 shrink-0 text-gold-dark">
      {paths.map((d, i) => (
        <motion.path key={i} d={d} variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] } } }} />
      ))}
    </svg>
  );
}

export function DetailedSpecs({ groups }: { groups: SpecGroup[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
      {groups.map((g, gi) => (
        <div key={g.group}>
          <p className="flex items-center gap-3 border-b border-ink/15 pb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-gold-dark">{String(gi + 1).padStart(2, "0")}</span>{g.group}
          </p>
          <ul className="divide-y divide-ink/10">
            {g.items.map((it) => (
              <motion.li
                key={it.title}
                className="flex items-start gap-5 py-5"
                initial={reduce ? "show" : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              >
                <Icon name={it.icon} />
                <div>
                  <h3 className="display !text-lg !font-semibold !leading-snug text-ink">{it.title}</h3>
                  <p className="mt-1 text-sm text-muted">{it.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
