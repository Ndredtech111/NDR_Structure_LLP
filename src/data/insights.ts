export const insightCategories = [
  "Real Estate News",
  "Property Buying Guides",
  "Investment Insights",
  "Bengaluru Property Market",
  "Home Buying Tips",
  "Legal & Documentation Awareness",
] as const;
export type InsightCategory = (typeof insightCategories)[number];

export interface Article {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  date: string; // ISO
  readMins: number;
  art: { hue: number; variant: 0 | 1 | 2 | 3 };
  body: { h?: string; p: string[] }[];
}

/** General educational drafts — have them reviewed by the company (and legal counsel for legal topics) before launch. */
export const articles: Article[] = [
  {
    slug: "how-to-shortlist-a-property-in-bengaluru",
    title: "How to Shortlist a Property in Bengaluru: A Buyer's Framework",
    category: "Property Buying Guides",
    excerpt: "A calm, step-by-step way to move from dozens of listings to a confident shortlist.",
    date: "2026-01-12",
    readMins: 5,
    art: { hue: 38, variant: 0 },
    body: [
      { h: "Start with constraints, not listings", p: ["Begin by fixing three numbers: your all-in budget, your acceptable commute, and the date you need possession. These filter the market far better than browsing."] },
      { h: "Score what matters", p: ["List five to seven criteria — location, builder track record, approvals, build quality, amenities, resale potential — and score each shortlisted property. Writing it down removes the pull of a polished sales presentation."] },
      { h: "Visit at different times", p: ["Visit on a weekday morning and a weekend evening. Traffic, noise and neighbourhood activity change a great deal, and a single visit rarely tells the whole story."] },
    ],
  },
  {
    slug: "understanding-rera-before-you-buy",
    title: "Understanding RERA Before You Buy",
    category: "Legal & Documentation Awareness",
    excerpt: "What RERA registration means for buyers and how to check a project's details yourself.",
    date: "2026-02-03",
    readMins: 4,
    art: { hue: 210, variant: 2 },
    body: [
      { h: "Why it matters", p: ["The Real Estate (Regulation and Development) Act, 2016 requires most residential and commercial projects above a certain size to be registered with the state regulatory authority before being marketed."] },
      { h: "Check it yourself", p: ["Ask for the project's RERA registration number and verify it on the Karnataka RERA website. Review the registered details — promoter, timelines, approvals and carpet-area disclosures — and compare them with what you are being told."] },
      { p: ["This article is general awareness, not legal advice. Consult a qualified property lawyer for your transaction."] },
    ],
  },
  {
    slug: "a-practical-property-due-diligence-checklist",
    title: "A Practical Property Due-Diligence Checklist",
    category: "Legal & Documentation Awareness",
    excerpt: "The documents prudent buyers ask to see before paying a token amount.",
    date: "2026-03-18",
    readMins: 6,
    art: { hue: 28, variant: 3 },
    body: [
      { h: "Title and ownership", p: ["Review the chain of title, sale deeds, and an encumbrance certificate covering a sufficient period. Confirm the seller's right to sell and that there are no pending disputes or charges."] },
      { h: "Approvals", p: ["For projects, check sanctioned plans, commencement and occupancy certificates as applicable, and RERA registration. For land, confirm land-use status and layout approvals."] },
      { h: "Khata and taxes", p: ["Verify the khata status and that property tax is current. Documentation requirements differ by property, so rely on a qualified lawyer for the final check."] },
    ],
  },
  {
    slug: "reading-bengaluru-micro-markets",
    title: "Reading Bengaluru's Micro-Markets",
    category: "Bengaluru Property Market",
    excerpt: "Why two kilometres can change commute, pricing and resale potential.",
    date: "2026-04-09",
    readMins: 5,
    art: { hue: 160, variant: 1 },
    body: [
      { h: "The city is many markets", p: ["Bengaluru's east, north and south corridors differ in employment clusters, infrastructure and neighbourhood maturity. A generic 'Bengaluru price' says little about any one address."] },
      { h: "Look for evidence", p: ["Track actual registered transactions, infrastructure that is funded and under construction (not just announced), and the pace of occupancy in nearby completed projects."] },
    ],
  },
  {
    slug: "thinking-about-property-as-an-investment",
    title: "Thinking About Property as an Investment — Without the Hype",
    category: "Investment Insights",
    excerpt: "Liquidity, holding costs and risk: the questions to ask before you invest.",
    date: "2026-05-21",
    readMins: 5,
    art: { hue: 200, variant: 2 },
    body: [
      { h: "No guaranteed outcomes", p: ["Property values can fall as well as rise, and selling can take time. Treat any promise of assured returns with caution."] },
      { h: "Count the full cost", p: ["Include stamp duty, registration, maintenance, taxes, vacancy periods and financing costs when comparing against other asset classes. Speak with a qualified financial or tax adviser."] },
    ],
  },
  {
    slug: "first-time-home-buyer-tips",
    title: "Ten Calm Tips for First-Time Home Buyers",
    category: "Home Buying Tips",
    excerpt: "Practical habits that keep a big decision clear-headed.",
    date: "2026-06-30",
    readMins: 4,
    art: { hue: 18, variant: 0 },
    body: [
      { h: "A few habits", p: ["Get your home-loan eligibility assessed before visiting properties. Keep a buffer beyond the down payment for registration, interiors and moving. Never pay large sums without written documentation. Take your time — a good decision rarely needs a same-day deadline."] },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const categorySlug = (c: string) => c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
