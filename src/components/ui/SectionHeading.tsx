import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, text, align = "left", dark = false }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center"; dark?: boolean }) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={`text-3xl leading-tight md:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-white/70" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}
