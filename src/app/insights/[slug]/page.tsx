import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import { articles, getArticle } from "@/data/insights";
import { formatDate } from "@/lib/util";
import { pageMeta } from "@/lib/seo";
import Picture from "@/components/ui/Picture";
import { articlePhotos } from "@/data/photos";
import { SITE_URL, company } from "@/data/company";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMeta({ title: a.title, description: a.excerpt, path: `/insights/${a.slug}` }) : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`, publisher: { "@type": "Organization", name: company.name } }} />
      <PageHero eyebrow={a.category} title={a.title} text={`${formatDate(a.date)} · ${a.readMins} min read`} art={a.art} image={articlePhotos[a.slug]} crumbs={[{ label: "Insights", href: "/insights" }, { label: a.category }]} />
      <article className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <p className="font-serif text-2xl leading-snug text-ink">{a.excerpt}</p>
          {a.body.map((s, i) => (
            <section key={i} className="mt-10">
              {s.h && <h2 className="mb-4 text-3xl">{s.h}</h2>}
              {s.p.map((t) => <p key={t} className="mb-4 text-lg leading-8 text-body/85">{t}</p>)}
            </section>
          ))}
          <p className="mt-14 border-t border-ink/10 pt-6 text-sm text-muted">This article is for general information only and is not legal, financial or tax advice.</p>
        </div>
      </article>
      <section className="bg-paper py-16"><div className="container-x"><h2 className="mb-8 text-3xl">Keep reading</h2>
        <div className="grid gap-8 md:grid-cols-3">{more.map((m) => <Link key={m.slug} href={`/insights/${m.slug}`} className="group block"><div className="aspect-[3/2] overflow-hidden bg-ink"><div className="relative h-full w-full"><Picture id={articlePhotos[m.slug]} alt={m.title} sizes="(min-width:768px) 33vw, 100vw" className="zoom-img" /></div></div><p className="eyebrow mt-4">{m.category}</p><h3 className="mt-1 text-xl group-hover:text-gold-dark">{m.title}</h3></Link>)}</div></div></section>
      <CtaBand />
    </>
  );
}
