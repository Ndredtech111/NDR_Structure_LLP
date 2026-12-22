"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import ArchArt, { type Art } from "@/components/ui/ArchArt";
import Picture from "@/components/ui/Picture";

export default function Gallery({ art, name, images = [] }: { art: Art; name: string; images?: (string | { src: string; cap: string; night?: string })[] }) {
  const frames: { art: Art; id?: string; night?: string; cap: string }[] = images.length
    ? images.map((im, n) => typeof im === "string" ? ({ art, id: im, cap: ["Exterior & interiors", "Living spaces", "Design details", "Residences"][n] ?? "Gallery" }) : ({ art, id: im.src, night: im.night, cap: im.cap }))
    : [
        { art, cap: "Exterior view" },
        { art: { ...art, variant: ((art.variant + 1) % 4) as Art["variant"], hue: art.hue + 12 }, cap: "Streetscape" },
        { art: { ...art, variant: ((art.variant + 2) % 4) as Art["variant"], hue: art.hue - 10 }, cap: "Skyline view" },
        { art: { ...art, variant: ((art.variant + 3) % 4) as Art["variant"], hue: art.hue + 25 }, cap: "Evening view" },
      ];
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((x) => ((x ?? 0) + 1) % frames.length);
      if (e.key === "ArrowLeft") setI((x) => ((x ?? 0) + frames.length - 1) % frames.length);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [i, frames.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
        {frames.map((f, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Open ${f.cap} of ${name}`}
            className={`group relative overflow-hidden bg-ink ${frames.length === 1 ? "col-span-2 aspect-[16/9] md:col-span-4" : n === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`}>
            {f.id ? <Picture id={f.id} night={f.night} alt={`${name} — ${f.cap} (sample image)`} sizes="(min-width:768px) 50vw, 100vw" className="zoom-img" /> : <ArchArt art={f.art} className="zoom-img h-full w-full" label={f.cap} />}
            <span className="absolute bottom-3 left-3 bg-black/50 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">{f.cap}</span>
          </button>
        ))}
      </div>
      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label="Image gallery" className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4" onClick={() => setI(null)}>
          <button className="absolute right-5 top-5 p-2 text-white" aria-label="Close gallery" onClick={() => setI(null)}><X size={28} /></button>
          <button className="absolute left-3 p-2 text-white" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setI((i + frames.length - 1) % frames.length); }}><ChevronLeft size={36} /></button>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[4/3] w-full md:aspect-video">{frames[i].id ? <Picture id={frames[i].id!} night={frames[i].night} alt={`${name} — ${frames[i].cap}`} sizes="90vw" width={2000} /> : <ArchArt art={frames[i].art} className="h-full w-full" label={frames[i].cap} />}</div>
            <p className="mt-3 text-center text-sm text-white/70">{frames[i].cap} · {i + 1}/{frames.length} · image for representation only</p>
          </div>
          <button className="absolute right-3 p-2 text-white" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setI((i + 1) % frames.length); }}><ChevronRight size={36} /></button>
        </div>
      )}
    </>
  );
}
