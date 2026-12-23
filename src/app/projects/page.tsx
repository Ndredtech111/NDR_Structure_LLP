import { projects } from "@/data/projects";
import { Suspense } from "react";
import ConstructionScene from "@/components/ui/ConstructionScene";
import PageHero from "@/components/ui/PageHero";
import PlaceholderNote from "@/components/ui/Placeholder";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import CtaBand from "@/components/ui/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Projects", description: "Explore residential, commercial, villa, apartment and plotted developments in Bengaluru with NDR Structure LLP.", path: "/projects" });

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Discover your next address." text="Filter by location, type, budget and status to find properties that fit." art={{ hue: 210, variant: 2 }} scene={<ConstructionScene />} crumbs={[{ label: "Projects" }]} />
      <section className="py-16 md:py-24">
        <div className="container-x">
          {projects.some((p) => p.isPlaceholder) && <div className="mb-8"><PlaceholderNote>Sample listings for design review — replace with verified projects.</PlaceholderNote></div>}
          <Suspense fallback={<p className="py-20 text-center text-muted">Loading projects…</p>}><ProjectsExplorer /></Suspense>
        </div>
      </section>
      <CtaBand title="Can't find what you're looking for?" text="Tell us your requirements and we'll look beyond the listings." />
    </>
  );
}
