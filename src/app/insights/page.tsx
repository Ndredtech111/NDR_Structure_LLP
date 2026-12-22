import { Suspense } from "react";
import InsightsBrowser from "@/components/ui/InsightsBrowser";
import InsightsScene from "@/components/ui/InsightsScene";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Insights", description: "Property buying guides, Bengaluru market insights, investment perspectives and legal awareness from NDR Structure LLP.", path: "/insights" });

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Real estate knowledge, plainly explained." text="Guides and perspectives to help you buy, invest and document with confidence." art={{ hue: 210, variant: 1 }} scene={<InsightsScene />} crumbs={[{ label: "Insights" }]} />
      <Suspense fallback={<div className="min-h-[40vh]" />}><InsightsBrowser /></Suspense>
      <CtaBand />
    </>
  );
}
