import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Picture from "@/components/ui/Picture";
import { projectPhoto } from "@/data/photos";
import { formatPrice, type Project } from "@/data/projects";
import { locations } from "@/data/locations";

const statusTone: Record<string, string> = { Upcoming: "bg-gold text-ink", Ongoing: "bg-sky text-ink", Completed: "bg-ink text-white" };

export default function ProjectCard({ p, large = false }: { p: Project; large?: boolean }) {
  const loc = locations.find((l) => l.slug === p.region)?.name;
  return (
    <article className="group relative">
      <Link href={`/projects/${p.slug}`} className="block" aria-label={`${p.name} — view details`}>
        <div className={`relative overflow-hidden bg-ink ${large ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
          <Picture id={p.image ?? projectPhoto(p.type, p.status)} night={p.imageNight} alt={p.image ? p.name : `${p.name} (sample image)`} sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="zoom-img" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className={`absolute left-4 top-4 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] ${statusTone[p.status]}`}>{p.status}</span>
          {p.isPlaceholder && <span className="absolute right-4 top-4 bg-black/55 px-2 py-1 text-[0.6rem] uppercase tracking-widest text-white/80">Sample</span>}
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="flex items-center gap-1.5 text-xs text-white/80"><MapPin size={13} aria-hidden />{p.locality ?? loc}</p>
            <h3 className="mt-1 text-2xl leading-tight">{p.name}</h3>
          </div>
        </div>
        <div className="flex items-center justify-between border-b border-ink/10 py-4">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">{p.type}</p>
            <p className="mt-1 font-medium text-ink">{formatPrice(p.startingPrice)}</p>
          </div>
          <span className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink transition group-hover:text-gold-dark">
            View Details <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
