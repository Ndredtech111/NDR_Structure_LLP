import type { Metadata } from "next";
import { SITE_URL, company } from "@/data/company";

export function pageMeta(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    robots: process.env.NEXT_PUBLIC_STATIC === "1" ? { index: false, follow: false } : opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${opts.title} | ${company.name}`,
      description: opts.description,
      url: `${SITE_URL}${opts.path}`,
      siteName: company.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: company.name }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}
