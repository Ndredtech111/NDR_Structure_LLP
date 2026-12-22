import PageHero from "./PageHero";
import PlaceholderNote from "./Placeholder";

export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero title={title} text={intro} art={{ hue: 220, variant: 2 }} crumbs={[{ label: title }]} />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <PlaceholderNote>Draft for review — must be reviewed and approved by qualified legal counsel before publication.</PlaceholderNote>
          {sections.map((s) => (
            <section key={s.h} className="mt-12"><h2 className="mb-4 text-3xl">{s.h}</h2>{s.p.map((t) => <p key={t} className="mb-4 leading-8 text-body/85">{t}</p>)}</section>
          ))}
        </div>
      </section>
    </>
  );
}
