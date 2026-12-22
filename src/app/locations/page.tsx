import Link from "next/link";
import LocationsScene from "@/components/ui/LocationsScene";
import PageHero from "@/components/ui/PageHero";
import ArchArt from "@/components/ui/ArchArt";
import Reveal from "@/components/ui/Reveal";
import PlaceholderNote from "@/components/ui/Placeholder";
import CtaBand from "@/components/ui/CtaBand";
import { locations } from "@/data/locations";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Locations", description: "Explore Bengaluru's key property markets — East, North and South Bengaluru — with NDR Structure LLP.", path: "/locations" });

export default function Locations() {
  return (
    <>
      <PageHero eyebrow="Locations" title="Know the market before you choose the address." text="A closer look at the Bengaluru corridors we focus on." art={{ hue: 160, variant: 3 }} scene={<LocationsScene />} crumbs={[{ label: "Locations" }]} />
      <section className="py-20 md:py-28">
        <div className="container-x">
          <PlaceholderNote>Confirm the markets the company actively serves before launch.</PlaceholderNote>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {locations.map((l, i) => (
              <Reveal key={l.slug} delay={(i % 2) * 0.1}>
                <Link href={`/locations/${l.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink"><ArchArt art={l.art} className="zoom-img h-full w-full" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><h2 className="absolute bottom-5 left-6 text-3xl text-white">{l.name}</h2></div>
                  <p className="mt-4 text-muted">{l.summary}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-gold-dark">{l.areas.join(" · ")}</p>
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
