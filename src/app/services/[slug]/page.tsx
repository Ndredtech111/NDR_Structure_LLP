import { notFound } from "next/navigation";
import NumIcon, { type NumIconName } from "@/components/ui/NumIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, AlertCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import ProjectCard from "@/components/projects/ProjectCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import JsonLd from "@/components/ui/JsonLd";
import { services, getService } from "@/data/services";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import { servicePhotos } from "@/data/photos";
import { SITE_URL, company } from "@/data/company";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta({ title: s.title, description: s.short, path: `/services/${s.slug}` }) : {};
}

const relatedFilter: Record<string, (c: string) => boolean> = {
  residential: (c) => c === "Residential",
  commercial: (c) => c === "Commercial",
  "land-plots": (c) => c === "Plotted",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const filter = relatedFilter[s.slug];
  const related = filter ? projects.filter((p) => filter(p.category)).slice(0, 3) : [];
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.short, provider: { "@type": "RealEstateAgent", name: company.name, url: SITE_URL }, areaServed: "Bengaluru" }} />
      <PageHero eyebrow="Service" title={s.title} text={s.short} art={s.art} image={servicePhotos[s.slug]} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div><SectionHeading eyebrow="Overview" title="How we help" /><Reveal><p className="mt-6 text-lg leading-relaxed text-muted">{s.intro}</p>
            {s.caution && <p className="mt-6 flex gap-3 border-l-2 border-gold bg-gold/10 p-4 text-sm"><AlertCircle size={18} className="mt-0.5 shrink-0 text-gold-dark" />{s.caution}</p>}</Reveal></div>
          <Reveal><h3 className="mb-5 text-2xl">What's included</h3><ul className="space-y-4">{s.offerings.map((o) => <li key={o} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-gold" />{o}</li>)}</ul></Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-x">
          <SectionHeading dark eyebrow="Our Process" title="Step by step" />
          <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-4">
            {s.process.map((p, i) => <Reveal key={p.title} delay={i * 0.08} className="bg-ink p-8"><NumIcon name={(["chat", "list", "pin", "doc", "key"] as const)[i % 5]} delay={i * 0.12} className="h-12 w-12" /><h3 className="mt-4 text-xl">{p.title}</h3><p className="mt-3 text-sm text-white/60">{p.text}</p></Reveal>)}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x"><SectionHeading eyebrow="Who it's for" title="Designed for" />
          <div className="mt-10 flex flex-wrap gap-3">{s.forWhom.map((w) => <span key={w} className="border border-ink/20 px-5 py-3 text-sm">{w}</span>)}</div></div>
      </section>

      {related.length > 0 && (
        <section className="bg-paper py-20 md:py-28"><div className="container-x"><SectionHeading eyebrow="Related Projects" title="Explore listings" />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">{related.map((p) => <ProjectCard key={p.slug} p={p} />)}</div></div></section>
      )}

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Get Started" title={`Enquire about ${s.title.toLowerCase()}`} text="Tell us what you're looking for and we'll respond with next steps." />
          <EnquiryForm formName={`service-${s.slug}`} />
        </div>
      </section>

      <section className="bg-paper py-16"><div className="container-x"><p className="eyebrow mb-5">Other services</p>
        <div className="flex flex-wrap gap-4">{others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`} className="border border-ink/20 px-5 py-3 text-sm transition hover:border-gold hover:text-gold-dark">{o.title}</Link>)}</div></div></section>
      <CtaBand />
    </>
  );
}
