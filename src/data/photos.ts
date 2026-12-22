/** Unsplash photo IDs (Unsplash License — free to use; credit appreciated). Files live locally in /public/photos/<id>-day.jpg with a <id>-night.jpg for dark mode. Swap for owned/licensed photography when available. */
export const photo = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const P = {
  livingStairs: "photo-1600607687920-4e2a09cf159d",
  livingLight: "photo-1600607687939-ce8a6c25118c",
  livingWarm: "photo-1600210492486-724fe5c67fb0",
  field: "photo-1500382017468-9049fed747ef",
  officeCorridor: "photo-1497366754035-f200968a6e72",
  officeOpen: "photo-1497366811353-6870744d04b2",
  towers: "photo-1486406146926-c627a92ad1ab",
} as const;

export const servicePhotos: Record<string, string> = {
  residential: P.livingStairs,
  commercial: P.officeOpen,
  "land-plots": P.field,
  "property-consultation": P.livingWarm,
  "investment-advisory": P.towers,
};

/** Project photo by type / status, plus a gallery pool by category. */
export const projectPhoto = (type: string, status: string): string =>
  type === "Villa" ? P.livingWarm
  : type === "Plot" ? P.field
  : type === "Office" ? P.officeOpen
  : type === "Retail" ? P.towers
  : status === "Completed" ? P.livingStairs
  : P.livingLight;

export const galleryPool: Record<string, string[]> = {
  Residential: [P.livingLight, P.livingWarm, P.livingStairs],
  Commercial: [P.officeCorridor, P.officeOpen, P.towers],
  Plotted: [P.field],
};

export const articlePhotos: Record<string, string> = {
  "how-to-shortlist-a-property-in-bengaluru": P.livingLight,
  "understanding-rera-before-you-buy": P.towers,
  "a-practical-property-due-diligence-checklist": P.officeCorridor,
  "reading-bengaluru-micro-markets": P.towers,
  "thinking-about-property-as-an-investment": P.officeOpen,
  "first-time-home-buyer-tips": P.livingWarm,
};
