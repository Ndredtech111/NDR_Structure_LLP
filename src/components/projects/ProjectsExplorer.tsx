"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { projects, budgetBands, type Project } from "@/data/projects";
import { locations } from "@/data/locations";
import ProjectCard from "./ProjectCard";

const tabs = ["All", "Residential", "Apartments", "Ongoing"] as const;
type Tab = (typeof tabs)[number];
const match = (p: Project, t: Tab) =>
  t === "All" || p.category === t || (t === "Apartments" && p.type === "Apartment") || p.status === t;

export default function ProjectsExplorer() {
  const sp = useSearchParams();
  const [tab, setTab] = useState<Tab>("All");
  const [loc, setLoc] = useState("all");
  const [type, setType] = useState("all");
  const [budget, setBudget] = useState(0);
  const [status, setStatus] = useState("all");

  useEffect(() => {
    const c = sp.get("category"), s = sp.get("status");
    const t = [c, s].find((x) => x && (tabs as readonly string[]).includes(x)) as Tab | undefined;
    setTab(t ?? "All");
  }, [sp]);

  const list = useMemo(() => {
    const b = budgetBands[budget];
    return projects.filter((p) =>
      match(p, tab) && (loc === "all" || p.region === loc) && (type === "all" || p.type === type) && (status === "all" || p.status === status) &&
      (budget === 0 || (p.startingPrice != null && p.startingPrice >= b.min && p.startingPrice < b.max)));
  }, [tab, loc, type, budget, status]);

  const sel = "field !border-ink/20 !bg-[var(--c-select)] px-3";
  const reset = () => { setTab("All"); setLoc("all"); setType("all"); setBudget(0); setStatus("all"); };

  return (
    <div>
      <div role="tablist" aria-label="Project categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`shrink-0 border px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition ${tab === t ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-gold"}`}>{t}</button>
        ))}
      </div>
      <form className="mt-8 grid gap-5 border-y border-ink/10 py-6 sm:grid-cols-2 lg:grid-cols-5" onSubmit={(e) => e.preventDefault()} aria-label="Project filters">
        {[
          { l: "Location", v: loc, s: setLoc, o: [["all", "All locations"], ...locations.map((x) => [x.slug, x.name])] },
          { l: "Property type", v: type, s: setType, o: [["all", "All types"], ...["Apartment", "Villa", "Office", "Retail", "Plot"].map((x) => [x, x])] },
          { l: "Project status", v: status, s: setStatus, o: [["all", "Any status"], ...["Upcoming", "Ongoing", "Completed"].map((x) => [x, x])] },
        ].map((f) => (
          <div key={f.l}>
            <label className="mb-1 block text-[0.7rem] uppercase tracking-[0.16em] text-muted" htmlFor={`f-${f.l}`}>{f.l}</label>
            <select id={`f-${f.l}`} className={sel} value={f.v} onChange={(e) => f.s(e.target.value)}>{f.o.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
          </div>
        ))}
        <div>
          <label className="mb-1 block text-[0.7rem] uppercase tracking-[0.16em] text-muted" htmlFor="f-budget">Budget</label>
          <select id="f-budget" className={sel} value={budget} onChange={(e) => setBudget(+e.target.value)}>{budgetBands.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}</select>
        </div>
        <div className="flex items-end"><button type="button" onClick={reset} className="text-sm underline underline-offset-4 hover:text-gold-dark">Reset filters</button></div>
      </form>
      <p className="mt-6 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? "project" : "projects"} found{budget !== 0 && " · budget filters apply only to projects with confirmed pricing"}</p>
      {list.length ? (
        <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      ) : (
        <div className="mt-12 border border-dashed border-ink/20 p-12 text-center"><p className="font-serif text-2xl">No projects match these filters.</p><button onClick={reset} className="btn btn-dark mt-6">Clear filters</button></div>
      )}
    </div>
  );
}
