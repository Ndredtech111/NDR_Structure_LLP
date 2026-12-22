import Link from "next/link";
import ArchArt, { type Art } from "./ArchArt";
import Parallax from "./Parallax";
import Picture from "./Picture";

export default function PageHero({ eyebrow, title, text, art, image, imageNight, scene, crumbs = [], children, footer }: { eyebrow?: string; title: string; text?: string; art: Art; image?: string; imageNight?: string; scene?: React.ReactNode; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <section className={`${footer ? "hero-fit " : ""}relative isolate flex ${footer ? "min-h-[100svh]" : "min-h-[62vh]"} flex-col justify-end overflow-hidden bg-ink text-white`}>
      <Parallax>{scene ? <><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgba(255,90,31,.22),transparent_60%)]" />{scene}</> : image ? <Picture id={image} night={imageNight} alt="" sizes="100vw" priority /> : <ArchArt art={art} className="h-full w-full" />}</Parallax>
      <div className={`absolute inset-0 bg-gradient-to-t from-ink ${scene ? "via-ink/25 to-transparent" : image ? "via-ink/75 to-ink/45" : "via-ink/55 to-ink/20"}`} />
      <div className={`container-x relative w-full ${footer ? "pt-28 pb-8 md:pb-10" : "pt-40"} ${footer ? "" : "pb-14 md:pb-20"}`}>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 text-xs tracking-wider text-white/60">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex gap-2"><span aria-hidden>/</span>{c.href ? <Link href={c.href} className="hover:text-gold">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-4 !text-gold">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl leading-[1.08] md:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-pretty text-lg text-white/75">{text}</p>}
        {children}
      </div>
      {footer && <div className="relative w-full border-t border-white/15 bg-ink/40 backdrop-blur-sm">{footer}</div>}
    </section>
  );
}
