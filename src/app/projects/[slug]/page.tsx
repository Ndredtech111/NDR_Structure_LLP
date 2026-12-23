import { DetailedSpecs } from "@/components/projects/DetailedSpecs";
import { asset } from "@/lib/asset";
import NumIcon, { type NumIconName } from "@/components/ui/NumIcon";
import { SpecList } from "@/components/projects/SpecList";
import { StatsStrip } from "@/components/projects/StatsStrip";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Download, MapPin, Route, Sparkles, FileText, ShieldCheck, Ruler, Building2, GraduationCap, HeartPulse, Maximize2, Info } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PlaceholderNote from "@/components/ui/Placeholder";
import JsonLd from "@/components/ui/JsonLd";
import Picture from "@/components/ui/Picture";
import Gallery from "@/components/projects/Gallery";
import ProjectCard from "@/components/projects/ProjectCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { projects, getProject, formatPrice } from "@/data/projects";
import { locations } from "@/data/locations";
import { company, SITE_URL } from "@/data/company";
import { pageMeta } from "@/lib/seo";
import { projectPhoto, galleryPool } from "@/data/photos";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.name, description: `${p.name} — ${p.type.toLowerCase()} ${p.status.toLowerCase()} project${p.locality ? ` in ${p.locality}, Bengaluru` : " in Bengaluru"}. ${p.tagline}`, path: `/projects/${p.slug}`, noindex: p.isPlaceholder });
}

const TBC = <span className="text-muted italic">To be confirmed</span>;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const region = locations.find((l) => l.slug === p.region);
  const similar = projects.filter((x) => x.slug !== p.slug && (x.category === p.category || x.region === p.region)).slice(0, 3);
  const heroImg = p.heroImage ?? projectPhoto(p.type, p.status);
  const galleryImgs = p.lifestyleGallery ?? [...new Set([projectPhoto(p.type, p.status), ...(galleryPool[p.category] ?? [])])].slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: p.name,
    description: p.tagline,
    url: `${SITE_URL}/projects/${p.slug}`,
    address: { "@type": "PostalAddress", ...(p.locality ? { streetAddress: p.locality } : {}), addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    additionalProperty: [{ "@type": "PropertyValue", name: "Status", value: p.status }, { "@type": "PropertyValue", name: "Property type", value: p.type }, ...(p.rera ? [{ "@type": "PropertyValue", name: "RERA registration", value: p.rera }] : [])],
    ...(p.isPlaceholder ? {} : { provider: { "@type": "RealEstateAgent", name: company.name } }),
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero eyebrow={`${p.category} · ${p.type} · ${p.status}`} title={p.name} text={p.tagline} art={p.art} image={heroImg} imageNight={p.heroImageNight} crumbs={[{ label: "Projects", href: "/projects" }, { label: p.name }]} footer={p.stats ? <StatsStrip stats={p.stats} /> : undefined}>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <span className="flex items-center gap-2 text-white/80"><MapPin size={16} className="text-gold" />{p.locality ?? region?.name}</span>
          <span className="font-serif text-2xl text-gold">{formatPrice(p.startingPrice)}</span>
          <a href="#enquire" className="btn btn-gold">Book a Site Visit</a>
        </div>
      </PageHero>

      {p.isPlaceholder && <div className="bg-gold/15 py-3 text-center text-sm text-gold-dark">Sample listing for design purposes — details below are placeholders, not real project information.</div>}

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading eyebrow="Overview" title={`About ${p.name}`} />
            <Reveal><p className="mt-6 text-lg leading-relaxed text-muted">{p.overview}</p></Reveal>
            {p.developer && <Reveal><p className="mt-5 text-sm text-muted">Developer: <strong className="font-semibold text-ink">{p.developer}</strong></p></Reveal>}
          </div>
          <Reveal>
            <aside className="border border-ink/10 bg-white p-8" aria-label="Key facts">
              <h3 className="mb-5 flex items-center gap-2 text-xl"><ShieldCheck size={18} className="text-gold" />Key facts</h3>
              <dl className="divide-y divide-ink/10 text-sm">
                {[["Status", p.status], ["Type", p.type], ["Location", p.locality ?? region?.name ?? null], ["Starting price", p.startingPrice ? formatPrice(p.startingPrice) : null], ["RERA No.", p.rera]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3"><dt className="text-muted">{k}</dt><dd className="break-all text-right font-medium">{v ?? TBC}</dd></div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
        {p.qualityOfLife && (
          <div className="container-x mt-16 grid gap-px bg-ink/10 md:grid-cols-3">
            {p.qualityOfLife.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.08} className="bg-cream p-8"><NumIcon name={(["leaf", "wind", "home"] as const)[i % 3]} delay={i * 0.12} /><h3 className="mt-4 text-2xl">{q.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{q.text}</p></Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="bg-paper py-20 md:py-28"><div className="container-x"><SectionHeading eyebrow="Gallery" title="A closer look" /><div className="mt-10"><Gallery art={p.art} name={p.name} images={galleryImgs} /></div><p className="mt-3 text-xs text-muted">{p.isPlaceholder ? "Illustrative stock photography. Replace with actual project photography." : "Images are for representation only and may differ from the final product."}{p.photoCredits && <> {p.photoCredits}</>}</p></div></section>

      {p.signature && (
        <section className="py-20 md:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Signature amenities" title="Curated for rest, play and everything between." />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {p.signature.map((a, i) => (
                <Reveal key={a.title} delay={(i % 4) * 0.07} className={i === 0 ? "lg:col-span-2 lg:row-span-2" : i >= 5 ? "lg:col-span-2" : ""}>
                  <figure className={`group relative h-full overflow-hidden bg-ink ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]" : "aspect-[4/3]"}`}>
                    <Picture id={a.image} night={a.imageNight} alt={`${a.title} — ${p.name} (representation)`} sizes="(min-width:1024px) 25vw, 100vw" className="zoom-img" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white"><h3 className="text-2xl md:text-3xl">{a.title}</h3><p className="mt-1 text-sm text-white/75">{a.line}</p></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.masterPlan && (
        <section className="bg-paper py-20 md:py-28">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6"><SectionHeading eyebrow="Master plan" title="Ten acres, planned around open space." />
              <a href={asset(p.masterPlan.src)} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><Maximize2 size={15} />View full size</a></div>
            <Reveal className="mt-10"><div className="relative overflow-hidden border border-ink/10 bg-white p-3 md:p-6">
              <Image src={p.masterPlan.src} alt={`Master plan of ${p.name}`} width={2200} height={1512} sizes="(min-width:1280px) 1200px, 100vw" className={`h-auto w-full ${p.masterPlan.night ? "img-day" : ""}`} />
              {p.masterPlan.night && <Image src={p.masterPlan.night} alt="" aria-hidden width={2200} height={1512} sizes="(min-width:1280px) 1200px, 100vw" className="img-night absolute inset-0 h-full w-full object-contain p-3 md:p-6" />}
            </div><p className="mt-3 flex gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" />{p.masterPlan.caption}</p></Reveal>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Specifications" title="Property specifications" />
            <SpecList specs={p.specs} tbc={TBC} />
          </div>
          <div>
            <SectionHeading eyebrow="Floor Plans" title="Plans & layouts" />
            {p.floorPlans.length ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {p.floorPlans.map((f) => (
                  <div key={f.label} className="border border-ink/10 bg-white p-6">
                    <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-ink/20 text-muted"><Ruler size={28} strokeWidth={1.2} /></div>
                    <p className="mt-4 font-medium">{f.label}</p><p className="text-sm text-muted">{f.size ?? "Size to be confirmed"}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 border border-dashed border-ink/25 bg-white p-8"><Ruler size={28} strokeWidth={1.2} className="text-gold" /><p className="mt-4 font-medium">Floor plans are not published here yet.</p><p className="mt-2 text-sm text-muted">Ask our team for the unit plans and sizes of the homes using the enquiry form below.</p></div>
            )}
          </div>
        </div>
      </section>

      {p.detailedSpecs && (
        <section className="bg-paper py-20 md:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Detailed specifications" title="What the homes are built with" />
            <DetailedSpecs groups={p.detailedSpecs} />
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">As per developer specifications</p>
          </div>
        </section>
      )}

      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-x">
          <SectionHeading dark eyebrow="Amenities" title="Thoughtful amenities" />
          <ul className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.amenities.map((a) => <li key={a} className="flex items-center gap-3 border-b border-white/10 pb-4"><Sparkles size={16} className="shrink-0 text-gold" />{a}</li>)}
          </ul>
          {p.amenityKey && (
            <details className="group mt-12 border border-white/15 p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium uppercase tracking-[0.18em]">
                <span>Full amenity key — {p.amenityKey.length} features</span><span className="text-gold group-open:hidden">Show</span><span className="hidden text-gold group-open:inline">Hide</span>
              </summary>
              <ol className="mt-6 columns-1 gap-10 text-sm text-white/75 sm:columns-2 lg:columns-3">
                {p.amenityKey.map((a, i) => <li key={a + i} className="break-inside-avoid py-1"><span className="mr-3 inline-block w-7 text-gold">{i + 1}.</span>{a}</li>)}
              </ol>
              <p className="mt-6 text-xs text-white/45">Numbered as in the master-plan key of the developer's brochure.</p>
            </details>
          )}
        </div>
      </section>

      {p.proximity && (
        <section className="py-20 md:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Convenience" title="Work, school and care within minutes." text="Approximate drive-time bands as presented by the developer." />
            <div className="mt-14 grid gap-px bg-ink/10 lg:grid-cols-3">
              {p.proximity.map((z, i) => (
                <Reveal key={z.range} delay={i * 0.08} className="bg-cream p-8">
                  <p className="font-serif text-4xl text-gold">{z.range}</p>
                  <h3 className="mt-2 text-2xl">{z.title}</h3>
                  <p className="mt-2 text-sm text-muted">{z.blurb}</p>
                  <dl className="mt-6 space-y-5 text-sm">
                    {([["Places of work", Building2, z.work], ["Education", GraduationCap, z.education], ["Healthcare", HeartPulse, z.healthcare]] as const).map(([k, Icon, list]) => (
                      <div key={k}><dt className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-dark"><Icon size={14} />{k}</dt><dd className="mt-1">{list.join(" · ")}</dd></div>
                    ))}
                  </dl>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-14 md:grid-cols-2">
          <div><SectionHeading eyebrow="Location" title="Location advantages" /><ul className="mt-8 space-y-4">{p.locationAdvantages.map((a) => <li key={a} className="flex gap-3 text-muted"><MapPin size={18} className="mt-1 shrink-0 text-gold" />{a}</li>)}</ul></div>
          <div><SectionHeading eyebrow="Connectivity" title="Getting around" /><ul className="mt-8 space-y-4">{p.connectivity.map((a) => <li key={a} className="flex gap-3 text-muted"><Route size={18} className="mt-1 shrink-0 text-gold" />{a}</li>)}</ul></div>
        </div>
        {p.source && <p className="container-x mt-12 flex gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" />{p.source}</p>}
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-8 md:grid-cols-3">
          <div className="border border-ink/10 bg-white p-8"><p className="eyebrow mb-3">Pricing</p><p className="font-serif text-3xl">{formatPrice(p.startingPrice)}</p><p className="mt-3 text-sm text-muted">Pricing is indicative and subject to change. Request a detailed cost sheet from our team.</p></div>
          <div className="border border-ink/10 bg-white p-8"><p className="eyebrow mb-3">RERA Information</p><p className="break-all font-serif text-2xl">{p.rera ?? "To be confirmed"}</p><p className="mt-3 text-sm text-muted">Please verify this registration on the Karnataka RERA website before you pay anything. <Link href="/rera-disclosures" className="underline">Read more</Link>.</p></div>
          <div className="border border-ink/10 bg-white p-8"><p className="eyebrow mb-3">Brochure</p>
            {p.brochureUrl ? <><p className="text-sm text-muted">The developer's project brochure (PDF).</p><a href={asset(p.brochureUrl)} download className="btn btn-dark mt-4"><Download size={16} />Download Brochure</a></> : <><FileText className="text-gold" /><p className="mt-3 text-sm text-muted">Brochure not yet available. Request it through the form below.</p></>}
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-ink py-20 text-white md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div><SectionHeading dark eyebrow="Site Visit Enquiry" title={`Visit ${p.name}`} text="Share your details and mention a preferred date in the message. Our team will confirm the visit with you." />{p.isPlaceholder && <div className="mt-6"><PlaceholderNote>Sample project — enquiry demonstrates the form only.</PlaceholderNote></div>}</div>
          <EnquiryForm dark formName="project-enquiry" defaultProject={p.name} defaultType={p.type === "Plot" ? "Plot / Land" : p.type} />
        </div>
      </section>

      {similar.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container-x"><SectionHeading eyebrow="Similar Projects" title="You may also like" />
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">{similar.map((s) => <ProjectCard key={s.slug} p={s} />)}</div></div>
        </section>
      )}
    </>
  );
}
