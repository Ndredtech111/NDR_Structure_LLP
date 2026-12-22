import { notFound } from "next/navigation";
import NumIcon, { type NumIconName } from "@/components/ui/NumIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import ProjectCard from "@/components/projects/ProjectCard";
import { locations, getLocation } from "@/data/locations";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = getLocation((await params).slug);
  return l ? pageMeta({ title: `Real Estate in ${l.name}`, description: l.summary, path: `/locations/${l.slug}` }) : {};
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  const list = projects.filter((p) => l.slug === "bengaluru" || p.region === l.slug);
  return (
    <>
      <PageHero eyebrow="Location" title={l.name} text={l.summary} art={l.art} crumbs={[{ label: "Locations", href: "/locations" }, { label: l.name }]} />
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div><SectionHeading eyebrow="Market overview" title={`Property in ${l.name}`} /><Reveal><p className="mt-6 text-lg leading-relaxed text-muted">{l.description}</p>
            <p className="mt-4 text-xs text-muted">General market context only; not a forecast. Verify current conditions before deciding.</p></Reveal></div>
          <Reveal><aside className="border border-ink/10 bg-white p-8"><h3 className="text-xl">Areas to know</h3>
            <ul className="mt-5 space-y-3">{l.areas.map((a) => <li key={a} className="flex items-center gap-3"><MapPin size={16} className="text-gold" />{a}</li>)}</ul></aside></Reveal>
        </div>
      </section>
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-x"><SectionHeading dark eyebrow="Considerations" title="What buyers weigh here" />
          <ul className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">{l.considerations.map((c, i) => <li key={c} className="bg-ink p-8"><NumIcon name={(["train", "building", "doc", "compass"] as const)[i % 4]} delay={i * 0.12} /><p className="mt-4">{c}</p></li>)}</ul></div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container-x"><SectionHeading eyebrow="Projects" title={`Projects in ${l.name}`} />
          {list.length ? <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div> : <p className="mt-8 text-muted">No listings currently.</p>}
          <div className="mt-14 flex flex-wrap gap-3">{locations.filter((x) => x.slug !== l.slug).map((x) => <Link key={x.slug} href={`/locations/${x.slug}`} className="border border-ink/20 px-5 py-3 text-sm hover:border-gold">{x.name}</Link>)}</div></div>
      </section>
      <CtaBand />
    </>
  );
}
