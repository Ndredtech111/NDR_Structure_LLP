import Link from "next/link";
import NumIcon, { type NumIconName } from "@/components/ui/NumIcon";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Compass, FileCheck2, HeartHandshake, Quote } from "lucide-react";
import Parallax from "@/components/ui/Parallax";
import ArchArt from "@/components/ui/ArchArt";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/ui/CtaBand";
import PlaceholderNote from "@/components/ui/Placeholder";
import ServiceShowcase from "@/components/services/ServiceShowcase";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { locations } from "@/data/locations";
import { articles } from "@/data/insights";
import { formatDate } from "@/lib/util";
import { pageMeta } from "@/lib/seo";
import Picture from "@/components/ui/Picture";
import { articlePhotos } from "@/data/photos";
import { company } from "@/data/company";

export const metadata = pageMeta({ title: "Premium Real Estate in Bengaluru", description: company.description, path: "/" });

const why = [
  { icon: ShieldCheck, t: "Transparency first", d: "Clear information on pricing, approvals and trade-offs — including when a property is not the right fit." },
  { icon: FileCheck2, t: "Diligence-minded", d: "We encourage and coordinate title, approval and RERA checks before you commit." },
  { icon: Compass, t: "Curated, not crowded", d: "A focused shortlist matched to your requirements instead of an endless catalogue." },
  { icon: HeartHandshake, t: "Support beyond the sale", d: "Documentation, loan and handover coordination so the journey stays smooth." },
];

const SHOW_TESTIMONIALS = false;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink text-white">
        <Parallax className="lg:left-[36%]">
          <Image src="/images/hero-day.jpg" alt="Miniature house resting on property documents and banknotes, in daylight" fill priority sizes="(min-width:1024px) 64vw, 100vw" className="hero-img hero-img-day object-cover object-[82%_center]" />
          <Image src="/images/hero-night.jpg" alt="" aria-hidden="true" fill sizes="(min-width:1024px) 64vw, 100vw" className="hero-img hero-img-night object-cover object-[82%_center]" />
        </Parallax>
        <div className="absolute inset-0 bg-ink/45 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink from-36% via-ink/55 via-52% to-transparent max-lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/25" />
        <div className="container-x relative pb-20 pt-36">
          <Reveal><p className="eyebrow mb-6 !text-gold">NDR Structure LLP · Bengaluru</p></Reveal>
          <Reveal delay={0.1}><h1 className="max-w-3xl text-5xl leading-[1.05] md:text-7xl">Building Trust. Shaping Better Real Estate Experiences.</h1></Reveal>
          <Reveal delay={0.2}><p className="mt-7 max-w-xl text-lg text-white/75">Discover thoughtfully selected real estate opportunities with NDR Structure LLP.</p></Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 md:-ml-[1.6rem] flex flex-wrap gap-x-2 gap-y-6">
              <Link href="/projects" className="btn-3d">Explore Properties <ArrowRight size={16} /></Link>
              <Link href="/contact" className="btn-3d btn-3d--soft">Connect With Us</Link>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[0.65rem] uppercase tracking-[0.3em] text-white/50 md:block" aria-hidden>Scroll</div>
      </section>

      {/* INTRO */}
      <section className="py-24 md:py-36">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[clamp(21rem,27vw,33rem)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,8rem)]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-ink lg:max-h-[min(78vh,40rem)] lg:max-w-none">
              <Picture id="/images/welcome-villa-day.webp" night="/images/welcome-villa-night.webp" alt="Modern luxury villa with a glass balcony and landscaped garden" sizes="(min-width:1024px) 33rem, 28rem" className="object-[50%_50%]" />
              <div className="absolute inset-4 border border-gold/60" />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Welcome" title="Real estate guidance built on clarity and care." />
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-muted">NDR Structure LLP helps buyers, investors and owners navigate Bengaluru's property landscape with confidence. We bring together carefully selected opportunities across residential, commercial and land, and pair them with honest, research-led guidance.</p>
              <p className="mt-4 leading-relaxed text-muted">Whether you are choosing a first home or evaluating a plotted development, our approach is the same: understand what matters to you, present the facts plainly, and support you through each step.</p>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-ink hover:text-gold-dark">Our story <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Featured Properties" title="Selected for location, quality and long-term value." />
            <Link href="/projects" className="btn-3d">All Projects <ArrowRight size={16} /></Link>
          </div>
          {projects.some((p) => p.isPlaceholder) && <div className="mt-6"><PlaceholderNote>Sample listings — replace with verified projects before launch.</PlaceholderNote></div>}
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 0.1}><ProjectCard p={p} large /></Reveal>)}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our Services" title="Support for every stage of your property journey." />
          <ServiceShowcase />
        </div>
      </section>

      {/* WHY */}
      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="Why NDR Structure LLP" title="Principles we hold ourselves to." />
          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.08} className="bg-ink p-8">
                <w.icon className="text-gold" size={30} strokeWidth={1.25} />
                <h3 className="mt-6 text-xl">{w.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl"><SectionHeading eyebrow="Featured Locations" title="Across Bengaluru's key property corridors." /></div>
            <Link href="/locations" className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-sm font-medium uppercase tracking-[0.16em] text-ink transition hover:border-gold hover:text-gold-dark">All locations <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {locations.map((l, i) => (
              <Reveal key={l.slug} delay={i * 0.08}>
                <Link href={`/locations/${l.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-ink sm:aspect-[4/5] lg:max-h-[min(58vh,30rem)] lg:w-full">
                  <ArchArt art={l.art} className="zoom-img h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white lg:p-6">
                    <h3 className="text-2xl">{l.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-white/70">{l.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Our Approach & Expertise" title="A considered process, from first conversation to handover." text="Every engagement follows a clear sequence so you always know where you stand." />
          <ol className="space-y-8">
            {["Listen — we map your needs, budget and timeline.", "Research — we assess location, approvals and value drivers.", "Curate — you receive a focused shortlist with honest trade-offs.", "Verify — we coordinate documentation and RERA checks.", "Complete — we support registration, loans and handover."].map((s, i) => (
              <Reveal key={s} delay={i * 0.06}>
                <li className="flex items-center gap-6 border-b border-ink/10 pb-6"><NumIcon name={(["chat", "search", "list", "shield", "key"] as const)[i % 5]} delay={0.05} className="h-9 w-9 shrink-0 self-center" /><span className="text-lg">{s}</span></li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials are hidden until verified client testimonials are available. Set SHOW_TESTIMONIALS to true to show them. */}
      {SHOW_TESTIMONIALS && (
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Client Voices" title="What clients say about working with us." />
          <div className="mt-6"><PlaceholderNote>Placeholder — no verified testimonials have been provided yet.</PlaceholderNote></div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[1, 2].map((n) => (
              <figure key={n} className="border border-dashed border-ink/25 bg-white p-10">
                <Quote className="text-gold" size={30} />
                <blockquote className="mt-5 font-serif text-xl text-muted">[Verified client testimonial to be added with the client's written permission.]</blockquote>
                <figcaption className="mt-6 text-sm text-muted">— Client name, property purchased</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* INSIGHTS */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Latest Insights" title="Knowledge for confident decisions." />
            <Link href="/insights" className="btn-3d">All Insights <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link href={`/insights/${a.slug}`} className="group block">
                  <div className="aspect-[3/2] overflow-hidden bg-ink"><div className="relative h-full w-full"><Picture id={articlePhotos[a.slug]} alt={a.title} sizes="(min-width:768px) 33vw, 100vw" className="zoom-img" /></div></div>
                  <p className="eyebrow mt-5">{a.category}</p>
                  <h3 className="mt-2 text-xl transition group-hover:text-gold-dark">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted">{formatDate(a.date)} · {a.readMins} min read</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
