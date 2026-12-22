import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServicesScene from "@/components/ui/ServicesScene";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";
import Picture from "@/components/ui/Picture";
import { servicePhotos } from "@/data/photos";

export const metadata = pageMeta({ title: "Services", description: "Residential, commercial, land and plot services plus property consultation and investment advisory from NDR Structure LLP.", path: "/services" });

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Expertise for every kind of property decision." text="From finding a home to evaluating an investment, we guide you with clarity and care." art={{ hue: 28, variant: 3 }} scene={<ServicesScene />} crumbs={[{ label: "Services" }]} />
      <div>
        {services.map((s, i) => (
          <section key={s.slug} className={i % 2 ? "bg-paper" : ""}>
            <div className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden bg-ink"><Picture id={servicePhotos[s.slug]} alt={s.title} sizes="(min-width:1024px) 50vw, 100vw" /><span className="absolute left-6 top-4 font-serif text-7xl text-white/25">0{i + 1}</span></div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow mb-4">Service 0{i + 1}</p>
                <h2 className="text-3xl md:text-4xl">{s.title}</h2>
                <p className="mt-5 leading-relaxed text-muted">{s.intro}</p>
                <ul className="mt-6 space-y-2 text-sm text-body">{s.offerings.slice(0, 3).map((o) => <li key={o} className="border-l-2 border-gold pl-3">{o}</li>)}</ul>
                <Link href={`/services/${s.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] hover:text-gold-dark">Learn more <ArrowRight size={16} /></Link>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
