import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import PlaceholderNote from "@/components/ui/Placeholder";
import CareerForm from "@/components/forms/CareerForm";
import { openings, cultureValues, showOpenings } from "@/data/careers";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Careers", description: "Join NDR Structure LLP — explore current openings and apply online.", path: "/careers" });

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build a career on trust." text="Join a team that values integrity, craft and ownership." art={{ hue: 200, variant: 2 }} crumbs={[{ label: "Careers" }]} />
      <section className="py-20 md:py-28">
        <div className="container-x"><SectionHeading eyebrow="Culture" title="How we work" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">{cultureValues.map((c, i) => <Reveal key={c.title} delay={i * 0.08}><h3 className="border-t-2 border-gold pt-5 text-2xl">{c.title}</h3><p className="mt-3 text-muted">{c.text}</p></Reveal>)}</div></div>
      </section>
      {showOpenings && (
      <section id="openings" className="bg-paper py-20 md:py-28">
        <div className="container-x"><SectionHeading eyebrow="Current Openings" title="Open positions" />
          <div className="mt-5"><PlaceholderNote>Sample openings — replace with real vacancies.</PlaceholderNote></div>
          <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {openings.map((o) => (
              <details key={o.id} className="group py-6">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
                  <div><h3 className="text-2xl">{o.title}</h3><p className="mt-1 text-sm text-muted">{o.type} · {o.location}</p></div>
                  <span className="text-sm uppercase tracking-[0.16em] text-gold-dark group-open:hidden">View</span><span className="hidden text-sm uppercase tracking-[0.16em] text-gold-dark group-open:inline">Hide</span>
                </summary>
                <p className="mt-5 text-muted">{o.summary}</p>
                <div className="mt-5 grid gap-8 md:grid-cols-2">
                  <div><h4 className="font-sans text-sm font-semibold uppercase tracking-wider">Responsibilities</h4><ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{o.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></div>
                  <div><h4 className="font-sans text-sm font-semibold uppercase tracking-wider">Requirements</h4><ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{o.requirements.map((r) => <li key={r}>{r}</li>)}</ul></div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      )}
      <section id="apply" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Apply" title="Send us your application" text="Upload your resume and tell us a little about yourself." />
          <div className="border border-ink/10 bg-white p-8 md:p-12"><CareerForm /></div>
        </div>
      </section>
    </>
  );
}
