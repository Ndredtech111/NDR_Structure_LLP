import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ArchArt from "@/components/ui/ArchArt";
import Reveal from "@/components/ui/Reveal";
import Picture from "@/components/ui/Picture";
import { services } from "@/data/services";
import { servicePhotos } from "@/data/photos";

/** Uses public/images/services/<slug>.(jpg|jpeg|webp|png) when present, otherwise the placeholder illustration. */
function serviceImage(slug: string) {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public/images/services", `${slug}.${ext}`))) return `/images/services/${slug}.${ext}`;
  }
  return null;
}

export default function ServiceShowcase() {
  return (
    <div className="mt-16 space-y-20 md:space-y-28">
      {services.map((s, i) => {
        const img = serviceImage(s.slug);
        const flip = i % 2 === 1;
        return (
          <article key={s.slug} className={`grid items-center gap-8 lg:gap-[clamp(3rem,6vw,8rem)] ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,46.7%)]" : "lg:grid-cols-[minmax(0,46.7%)_minmax(0,1fr)]"}`}>
            <Reveal className={flip ? "lg:order-2" : ""}>
              <Link href={`/services/${s.slug}`} className="group block" aria-label={`${s.title} — explore service`}>
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  {img ? (
                    <Image src={img} alt={`${s.title} — NDR Structure LLP`} fill sizes="(min-width:1024px) 47vw, 100vw" className="zoom-img object-cover" />
                  ) : servicePhotos[s.slug] ? (
                    <Picture id={servicePhotos[s.slug]} alt={`${s.title} — NDR Structure LLP`} sizes="(min-width:1024px) 47vw, 100vw" className="zoom-img" />
                  ) : (
                    <ArchArt art={s.art} className="zoom-img h-full w-full" label={`${s.title} illustration`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 bg-cream px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink">0{i + 1}</span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={0.12} className={flip ? "lg:order-1" : ""}>
              <p className="eyebrow mb-5">0{i + 1} · NDR services</p>
              <h3 className="display text-4xl leading-[1.05] md:text-6xl">{s.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-muted">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="group mt-8 inline-flex items-center gap-3 border-b border-ink pb-1 text-sm font-medium uppercase tracking-[0.16em] text-ink transition hover:border-gold hover:text-gold-dark">
                Explore service <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}
