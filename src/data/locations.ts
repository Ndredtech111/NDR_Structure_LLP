import type { Region } from "./projects";

export interface Location {
  slug: Region;
  name: string;
  summary: string;
  description: string;
  areas: string[];
  considerations: string[];
  art: { hue: number; variant: 0 | 1 | 2 | 3 };
}

/** Confirm with the company which markets are actively served before launch. */
export const locations: Location[] = [
  {
    slug: "bengaluru",
    name: "Bengaluru",
    summary: "Karnataka's capital and one of India's most active property markets.",
    description:
      "Bengaluru's real estate market spans established central neighbourhoods, fast-growing peripheries and a deep commercial base. We help buyers understand how each part of the city differs before they shortlist.",
    areas: ["Central Bengaluru", "East", "North", "South", "West"],
    considerations: ["Commute and metro access", "Social infrastructure", "Approvals and documentation", "Long-term development plans"],
    art: { hue: 38, variant: 0 },
  },
  {
    slug: "east-bengaluru",
    name: "East Bengaluru",
    summary: "A major technology and residential corridor.",
    description:
      "East Bengaluru is widely associated with technology parks, established residential communities and ongoing infrastructure development. Buyers weigh commute patterns, school access and neighbourhood maturity.",
    areas: ["Whitefield", "KR Puram", "Marathahalli", "Sarjapur Road"],
    considerations: ["Traffic and commute", "Metro extension timelines", "Community amenities", "Resale liquidity"],
    art: { hue: 28, variant: 1 },
  },
  {
    slug: "north-bengaluru",
    name: "North Bengaluru",
    summary: "A growth corridor shaped by airport access and new layouts.",
    description:
      "North Bengaluru draws interest through airport connectivity, plotted developments and newer townships. Verifying approvals and infrastructure delivery is especially important in emerging layouts.",
    areas: ["Hebbal", "Yelahanka", "Devanahalli", "Thanisandra"],
    considerations: ["Airport access", "Layout approvals", "Infrastructure delivery", "Appreciation horizon"],
    art: { hue: 200, variant: 2 },
  },
  {
    slug: "south-bengaluru",
    name: "South Bengaluru",
    summary: "Established neighbourhoods alongside expanding southern corridors.",
    description:
      "South Bengaluru combines mature residential areas with business districts and developing corridors. It appeals to buyers seeking a balance of amenities, greenery and connectivity.",
    areas: ["JP Nagar", "Electronic City", "Kanakapura Road", "Bannerghatta Road"],
    considerations: ["Metro and arterial roads", "Established vs emerging pockets", "Schools and healthcare", "Price-to-space balance"],
    art: { hue: 160, variant: 3 },
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
