import CivilScene from "@/components/ui/CivilScene";
import NumIcon, { type NumIconName } from "@/components/ui/NumIcon";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ArchArt from "@/components/ui/ArchArt";
import CtaBand from "@/components/ui/CtaBand";
import PlaceholderNote from "@/components/ui/Placeholder";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About Us", description: "Learn about NDR Structure LLP — our approach, values and commitment to transparent real estate guidance in Bengaluru.", path: "/about" });

const valueIcons: NumIconName[] = ["shield", "eye", "heart", "search"];
const values = [
  ["Integrity", "Honest advice, even when it means saying no."],
  ["Clarity", "Plain-language information on pricing, approvals and risk."],
  ["Care", "Your requirements shape every recommendation."],
  ["Diligence", "Verification before commitment, always."],
];

const SHOW_LEADERSHIP = false;
const SHOW_MILESTONES = false;

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A Bengaluru real estate firm built around trust." text="NDR Structure LLP pairs thoughtfully selected property opportunities with transparent, research-led guidance." art={{ hue: 38, variant: 0 }} scene={<CivilScene />} crumbs={[{ label: "About" }]} />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Introduction" title="Who we are" />
          <Reveal>
            <p className="text-lg leading-relaxed text-muted">NDR Structure LLP is a real estate firm based in Bengaluru, Karnataka. We work across residential, commercial and land opportunities, helping buyers and investors make well-informed decisions.</p>
            <p className="mt-5 leading-relaxed text-muted">Our focus is simple: honest information, careful selection and dependable support from the first conversation to the final handover.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our Story" title="Why NDR Structure LLP exists" />
            <Reveal><p className="mt-6 leading-relaxed text-muted">Property decisions are among the most significant a family or business makes — yet information is often scattered and one-sided. We set out to change that experience by putting clarity at the centre.</p>
              <div className="mt-6"><PlaceholderNote>Founding story, year of establishment and milestones to be provided by the company.</PlaceholderNote></div></Reveal>
          </div>
          <Reveal><div className="aspect-[4/3] overflow-hidden bg-ink"><ArchArt art={{ hue: 28, variant: 3 }} className="h-full w-full" /></div></Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-px bg-ink/10 bg-clip-content md:grid-cols-2">
          {[["Our Vision", "To be a Bengaluru real estate brand known for trust, transparency and thoughtful guidance."], ["Our Mission", "To help every client choose the right property with clear information, careful diligence and respectful service."]].map(([t, d]) => (
            <Reveal key={t} className="bg-cream p-10 md:p-16"><p className="eyebrow mb-4">{t}</p><p className="font-serif text-2xl leading-snug md:text-3xl">{d}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="Core Values" title="What guides our work." />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><NumIcon name={valueIcons[i]} delay={i * 0.12} className="h-12 w-12" /><h3 className="mt-4 text-2xl">{t}</h3><p className="mt-3 text-sm text-white/60">{d}</p></Reveal>)}
          </div>
        </div>
      </section>

      {/* Leadership is hidden until real names, photos and bios are supplied. Set SHOW_LEADERSHIP to true to show it. */}
      {SHOW_LEADERSHIP && (
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Leadership" title="The people behind NDR Structure LLP" />
          <div className="mt-6"><PlaceholderNote>Leadership names, photographs and biographies to be provided. None have been invented.</PlaceholderNote></div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => <div key={n} className="border border-dashed border-ink/25 p-8"><div className="mb-5 aspect-square bg-ink/5" /><p className="font-serif text-xl text-muted">[Name — Designation]</p><p className="mt-2 text-sm text-muted">[Short biography]</p></div>)}
          </div>
        </div>
      </section>
      )}

      {/* Milestones are hidden until the company supplies its real history. Set SHOW_MILESTONES to true to show them. */}
      {SHOW_MILESTONES && (
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Milestones" title="Our journey" />
            <div className="mt-6"><PlaceholderNote>Milestones to be supplied by the company — no history has been assumed.</PlaceholderNote></div>
          </div>
          <ol className="space-y-6 border-l border-gold pl-8">
            {[1, 2, 3].map((n) => <li key={n} className="text-muted">[Year] — Milestone to be added</li>)}
          </ol>
        </div>
      </section>
      )}

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Why NDR Structure LLP" title="A partner, not just an intermediary." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[["Buyer-first advice", "Recommendations follow your needs, not a sales target."], ["Verification mindset", "Approvals, title and RERA details are checked, not assumed."], ["Local focus", "Concentrated on Bengaluru's micro-markets."]].map(([t, d]) => <Reveal key={t}><h3 className="border-t-2 border-gold pt-5 text-2xl">{t}</h3><p className="mt-3 text-muted">{d}</p></Reveal>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
