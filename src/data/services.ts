export interface Service {
  slug: string;
  title: string;
  short: string;
  intro: string;
  offerings: string[];
  process: { title: string; text: string }[];
  forWhom: string[];
  art: { hue: number; variant: 0 | 1 | 2 | 3 };
  caution?: string;
}

export const services: Service[] = [
  {
    slug: "residential",
    title: "Residential Properties",
    short: "Apartments, villas and homes selected around how you actually live.",
    intro:
      "Choosing a home is a long-term decision. We help you shortlist residences that fit your family, budget and daily routine, and walk you through each step from first visit to documentation.",
    offerings: [
      "Requirement mapping — budget, configuration, commute and lifestyle",
      "Curated shortlists of apartments, villas and independent homes",
      "Accompanied site visits and honest side-by-side comparisons",
      "Guidance on payment plans, home-loan coordination and registration steps",
      "Handover and post-purchase coordination support",
    ],
    process: [
      { title: "Understand", text: "A conversation about your needs, timelines and budget." },
      { title: "Shortlist", text: "A focused set of options with clear pros and trade-offs." },
      { title: "Visit", text: "Accompanied visits so you can judge location and build quality first-hand." },
      { title: "Decide", text: "Support with documentation checks and transaction coordination." },
    ],
    forWhom: ["First-time home buyers", "Families upgrading", "NRIs buying in Bengaluru", "Second-home buyers"],
    art: { hue: 38, variant: 0 },
  },
  {
    slug: "commercial",
    title: "Commercial Properties",
    short: "Workspaces, retail and commercial assets for businesses and investors.",
    intro:
      "From offices to high-street retail, we help businesses and investors evaluate commercial space on location, accessibility, specification and long-term utility.",
    offerings: [
      "Office and retail space search matched to operational needs",
      "Location and catchment evaluation",
      "Support in comparing lease and ownership options",
      "Coordination of due-diligence documentation",
      "Introductions to legal and technical professionals where required",
    ],
    process: [
      { title: "Brief", text: "Space, access, parking and growth requirements." },
      { title: "Search", text: "Shortlisting across relevant business districts." },
      { title: "Evaluate", text: "Specification, compliance and commercial terms review." },
      { title: "Conclude", text: "Negotiation support and documentation coordination." },
    ],
    forWhom: ["Growing businesses", "Professional practices", "Retail operators", "Commercial investors"],
    art: { hue: 210, variant: 2 },
  },
  {
    slug: "land-plots",
    title: "Land & Plotted Developments",
    short: "Plots and land parcels, with careful attention to title and approvals.",
    intro:
      "Land demands extra diligence. We help you identify plotted developments and parcels and coordinate the checks that matter — title, approvals, land-use and access — before you commit.",
    offerings: [
      "Plotted development and land-parcel sourcing",
      "Coordination of title and approval verification with qualified professionals",
      "Site and access assessment",
      "Guidance on land-use, layout approval and registration steps",
      "Support for long-term holding and build-later plans",
    ],
    process: [
      { title: "Define", text: "Purpose: build, hold or invest." },
      { title: "Source", text: "Approved layouts and parcels that fit." },
      { title: "Verify", text: "Document checks coordinated with legal professionals." },
      { title: "Register", text: "Transaction and registration coordination." },
    ],
    forWhom: ["Custom-home builders", "Long-term land investors", "Farm and weekend-home seekers"],
    art: { hue: 110, variant: 1 },
    caution: "Land transactions require independent legal verification of title and approvals before purchase.",
  },
  {
    slug: "property-consultation",
    title: "Property Consultation",
    short: "Structured guidance on selection, requirements and due diligence.",
    intro:
      "Our consultation service gives you clarity before you commit: defining requirements, comparing options objectively and coordinating the due-diligence steps a prudent buyer should take.",
    offerings: [
      "Buyer requirement workshop and priority-setting",
      "Neutral comparison of shortlisted properties",
      "Due-diligence checklist and coordination with legal professionals",
      "Explanation of RERA information, approvals and documentation",
      "Negotiation and closing support",
    ],
    process: [
      { title: "Discover", text: "Capture goals, constraints and timelines." },
      { title: "Compare", text: "Objective scoring across location, quality and value." },
      { title: "Diligence", text: "Document and approval checks via qualified professionals." },
      { title: "Close", text: "Coordinated closing with clear next steps." },
    ],
    forWhom: ["Buyers comparing multiple options", "Out-of-city and NRI buyers", "First-time purchasers"],
    art: { hue: 28, variant: 3 },
  },
  {
    slug: "investment-advisory",
    title: "Investment Advisory",
    short: "Research-led property investment guidance — no guaranteed returns.",
    intro:
      "We help you think about property as part of a considered plan: understanding micro-markets, holding periods, liquidity and risk. Real estate values can rise or fall, and we never promise or guarantee returns.",
    offerings: [
      "Micro-market research and corridor analysis",
      "Comparison of residential, commercial and land strategies",
      "Holding-period, liquidity and risk discussion",
      "Rental-yield and cost-of-ownership framing based on verified inputs",
      "Coordination with your tax and financial advisers",
    ],
    process: [
      { title: "Objective", text: "Time horizon, capital and risk appetite." },
      { title: "Research", text: "Market evidence and comparable analysis." },
      { title: "Options", text: "Transparent trade-offs across asset types." },
      { title: "Review", text: "Periodic review as circumstances change." },
    ],
    forWhom: ["Individual investors", "Family offices", "Business owners diversifying into real estate"],
    art: { hue: 200, variant: 2 },
    caution:
      "Property investments carry risk, including loss of capital. Nothing on this website is financial, legal or tax advice, and no returns are guaranteed.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
