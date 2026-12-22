import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { articles } from "@/data/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/about", "/projects", "/services", "/locations", "/insights", "/contact", "/careers", "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/rera-disclosures"];
  return [
    ...fixed.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now })),
    // placeholder projects are noindex, so they are excluded
    ...projects.filter((p) => !p.isPlaceholder).map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: now })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now })),
    ...locations.map((l) => ({ url: `${SITE_URL}/locations/${l.slug}`, lastModified: now })),
    ...articles.map((a) => ({ url: `${SITE_URL}/insights/${a.slug}`, lastModified: new Date(a.date) })),
  ];
}
