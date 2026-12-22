import Link from "next/link";
import InsightsScene from "@/components/ui/InsightsScene";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import { articles, insightCategories, categorySlug } from "@/data/insights";
import { formatDate } from "@/lib/util";
import { pageMeta } from "@/lib/seo";
import Picture from "@/components/ui/Picture";
import { articlePhotos } from "@/data/photos";

export const metadata = pageMeta({ title: "Insights", description: "Property buying guides, Bengaluru market insights, investment perspectives and legal awareness from NDR Structure LLP.", path: "/insights" });

export default async function Insights({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const cat = (await searchParams).category;
  const active = insightCategories.find((c) => categorySlug(c) === cat);
  const list = active ? articles.filter((a) => a.category === active) : articles;
  return (
    <>
      <PageHero eyebrow="Insights" title="Real estate knowledge, plainly explained." text="Guides and perspectives to help you buy, invest and document with confidence." art={{ hue: 210, variant: 1 }} scene={<InsightsScene />} crumbs={[{ label: "Insights" }]} />
      <section className="py-16 md:py-24">
        <div className="container-x">
          <nav aria-label="Insight categories" className="flex flex-wrap gap-2">
            <Link href="/insights" className={`border px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.14em] ${!active ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-gold"}`}>All</Link>
            {insightCategories.map((c) => <Link key={c} href={`/insights?category=${categorySlug(c)}`} className={`border px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.14em] ${active === c ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-gold"}`}>{c}</Link>)}
          </nav>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.08}>
                <article><Link href={`/insights/${a.slug}`} className="group block">
                  <div className="aspect-[3/2] overflow-hidden bg-ink"><div className="relative h-full w-full"><Picture id={articlePhotos[a.slug]} alt={a.title} sizes="(min-width:1024px) 33vw, 100vw" className="zoom-img" /></div></div>
                  <p className="eyebrow mt-5">{a.category}</p>
                  <h2 className="mt-2 text-2xl transition group-hover:text-gold-dark">{a.title}</h2>
                  <p className="mt-3 text-sm text-muted">{a.excerpt}</p>
                  <p className="mt-3 text-xs text-muted">{formatDate(a.date)} · {a.readMins} min read</p>
                </Link></article>
              </Reveal>
            ))}
          </div>
          {list.length === 0 && <p className="py-16 text-center text-muted">No articles in this category yet.</p>}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
