import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
export const dynamic = "force-static";

/** The GitHub Pages build is a preview: ask search engines not to index it. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_STATIC === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
