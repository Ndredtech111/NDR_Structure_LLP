/**
 * PROJECT DATA — every entry below is a SAMPLE placeholder used to build and
 * test the templates. Replace with real, verified projects. Never publish
 * prices, specifications or RERA numbers that have not been confirmed.
 * Any field left `null`/empty is rendered as "to be confirmed" on the site.
 */
export type Category = "Residential" | "Commercial" | "Plotted";
export type PropertyType = "Apartment" | "Villa" | "Office" | "Retail" | "Plot";
export type Status = "Upcoming" | "Ongoing" | "Completed";
export type Region = "bengaluru" | "east-bengaluru" | "north-bengaluru" | "south-bengaluru";

export interface Project {
  slug: string;
  name: string;
  category: Category;
  type: PropertyType;
  status: Status;
  region: Region;
  locality: string | null;
  /** Starting price in INR, only if confirmed. */
  startingPrice: number | null;
  tagline: string;
  overview: string;
  specs: { label: string; value: string | null }[];
  floorPlans: { label: string; size: string | null }[];
  amenities: string[];
  locationAdvantages: string[];
  connectivity: string[];
  rera: string | null;
  brochureUrl: string | null;
  /** Art direction for the placeholder imagery (replace with real photography). */
  art: { hue: number; variant: 0 | 1 | 2 | 3 };
  isPlaceholder: boolean;
  /* ---- optional rich content (used by fully-built projects) ---- */
  /** Public path for cards/hero, e.g. /projects/x/hero.jpg (falls back to stock/illustration). */
  image?: string;
  heroImage?: string;
  /** Dark-mode variants (optional). */
  imageNight?: string;
  heroImageNight?: string;
  developer?: string;
  /** Photo credits line, shown under the gallery. */
  photoCredits?: string;
  /** Where the facts come from, shown on the page. */
  source?: string;
  stats?: { value: string; label: string }[];
  qualityOfLife?: { title: string; text: string }[];
  signature?: { title: string; line: string; image: string; imageNight?: string }[];
  lifestyleGallery?: { src: string; cap: string; night?: string }[];
  masterPlan?: { src: string; night?: string; caption: string };
  detailedSpecs?: { group: string; items: { title: string; text: string; icon: string }[] }[];
  amenityKey?: string[];
  proximity?: { range: string; title: string; blurb: string; work: string[]; education: string[]; healthcare: string[] }[];
}

const genericSpecs = (extra: { label: string; value: string | null }[] = []) => [
  { label: "Land parcel", value: null },
  { label: "Total units", value: null },
  { label: "Possession", value: null },
  ...extra,
];

import { habulusAmenityKey } from "./habulus-amenities";

export const projects: Project[] = [
  {
    slug: "habulus-oasis-grove",
    name: "Habulus Oasis Grove",
    category: "Residential",
    type: "Apartment",
    status: "Ongoing",
    region: "south-bengaluru",
    locality: "Electronic City, Phase 1",
    startingPrice: null,
    tagline: "The O.G. — 2 & 3 bedroom homes on 10+ acres with 83% open space, in the heart of Electronic City Phase 1.",
    overview:
      "Habulus Oasis Grove (The O.G.) is a residential community of 2 and 3 bedroom homes in Electronic City Phase 1, Bengaluru. Spread across more than 10 acres with 83% open space, it is planned around five towers of well-ventilated homes with no common walls, a 42,000 sq ft signature clubhouse and over 100 lifestyle amenities — set within a self-governed township that is home to major technology employers.",
    specs: [
      { label: "Land parcel", value: "Over 10 acres" },
      { label: "Open space", value: "83%" },
      { label: "Towers", value: "5" },
      { label: "Configurations", value: "2 & 3 bedroom homes" },
      { label: "Home planning", value: "Well ventilated, no common walls" },
      { label: "Clubhouse", value: "42,000 sq ft signature clubhouse" },
      { label: "Amenities", value: "100+ lifestyle experiences" },
      { label: "Total units", value: null },
      { label: "Possession", value: null },
    ],
    floorPlans: [],
    amenities: [
      "Swimming pool & kids' pool", "42,000 sq ft signature clubhouse", "Rock climbing wall", "Outdoor amphitheatre",
      "Nature trail & jogging track", "Fruit orchard & organic vegetable garden", "Butterfly park", "Pickle ball, lawn tennis & half basketball",
      "Cricket pitch, football court & skating rink", "Yoga pods & meditation lawn", "Children's play area & tree house", "Dog park & family recreation area",
    ],
    locationAdvantages: [
      "Electronic City is an 800+ acre, self-governed formal industrial township with 50 years of growth, 200+ companies and 100,000+ professionals",
      "500+ security personnel, strategic CCTV, a dedicated police station and an on-premises fire station across the township",
      "Brochure cites 4 minutes from Wipro; neighbours in the township include Infosys, Tech Mahindra, HP, Biocon, TCS, Continental, Genpact and Siemens",
      "Brochure cites ambient temperatures 2–3°C cooler than the city and an AQI of about 71, consistently lower than the city centre",
    ],
    connectivity: [
      "Direct access via the Elevated Expressway and NH-7",
      "Seamless city-wide integration through the NICE Road",
      "Future-proof transit with Yellow Line Metro; a planned 11 km Yellow Line extension will serve areas further south and improve interstate connectivity towards Hosur",
      "Fast-tracked Satellite Town Ring Road and Peripheral Ring Road projects will connect E-City directly to Kempegowda International Airport and key manufacturing hubs, bypassing city traffic (as stated in the brochure)",
    ],
    rera: "PRM/KA/RERA/1251/308/PR/070526/008630",
    brochureUrl: "/projects/habulus-og/brochure.pdf",
    art: { hue: 18, variant: 0 },
    isPlaceholder: false,
    image: "/projects/habulus-og/clubhouse.jpg",
    imageNight: "/projects/habulus-og/clubhouse-night.jpg",
    heroImage: "/projects/habulus-og/hero-day.jpg",
    heroImageNight: "/projects/habulus-og/hero-night.jpg",
    developer: "Habulus",
    photoCredits: "Photography via Unsplash: Aaron Burden, Alex Chan, Ariel Domenden, Bady Abbas, Clay Banks, Cory Bjork, Huy Nguyen, Marcel Smits, November Wong, Yash Parashar and Zac Gudakov.",
    source: "Details on this page are taken from the developer's brochure for Habulus – The O.G., E-City Phase 1. Distances, timelines and infrastructure statements are the developer's and should be verified independently before you decide.",
    stats: [
      { value: "10+", label: "Acres" },
      { value: "83%", label: "Open space" },
      { value: "5", label: "Towers" },
      { value: "2 & 3", label: "Bedroom homes" },
      { value: "42,000", label: "Sq ft clubhouse" },
      { value: "100+", label: "Amenities" },
    ],
    qualityOfLife: [
      { title: "The environmental premium", text: "Ambient temperatures 2–3°C cooler than the city, per the developer." },
      { title: "Cleaner air", text: "AQI of about 71, consistently lower than the congested city centre, per the developer." },
      { title: "From work hub to sanctuary", text: "Live close to work and reclaim 2–3 hours of your day, every day." },
    ],
    signature: [
      { title: "Swimming pool", line: "Where mornings begin in still water and endless sky.", image: "/projects/habulus-og/pool.jpg", imageNight: "/projects/habulus-og/pool-night.jpg" },
      { title: "Signature clubhouse", line: "The central hub for community, wellness and premium lounge experiences.", image: "/projects/habulus-og/clubhouse.jpg", imageNight: "/projects/habulus-og/clubhouse-night.jpg" },
      { title: "Outdoor amphitheatre", line: "Under open skies, every story finds its stage.", image: "/projects/habulus-og/amphitheatre-day.jpg", imageNight: "/projects/habulus-og/amphitheatre-night.jpg" },
      { title: "Rock climbing wall", line: "Elevation, mastered one hold at a time.", image: "/projects/habulus-og/rock-day.jpg", imageNight: "/projects/habulus-og/rock-night.jpg" },
      { title: "Nature trail", line: "A quiet path through canopy and calm.", image: "/projects/habulus-og/trail-day.jpg", imageNight: "/projects/habulus-og/trail-night.jpg" },
      { title: "Fruit orchard", line: "Fruit, sunlight and the season's slowest luxury.", image: "/projects/habulus-og/orchard-day.jpg", imageNight: "/projects/habulus-og/orchard-night.jpg" },
      { title: "Butterfly park", line: "A garden suspended in flight.", image: "/projects/habulus-og/butterfly.jpg", imageNight: "/projects/habulus-og/butterfly-night.jpg" },
    ],
    lifestyleGallery: [
      { src: "/projects/habulus-og/pool-garden-day.jpg", night: "/projects/habulus-og/pool-garden-night.jpg", cap: "Pool & garden" },
      { src: "/projects/habulus-og/lifestyle-day.jpg", night: "/projects/habulus-og/lifestyle-night.jpg", cap: "Light-filled living" },
      { src: "/projects/habulus-og/family-day.jpg", night: "/projects/habulus-og/family-night.jpg", cap: "Family living" },
      { src: "/projects/habulus-og/wellness-day.jpg", night: "/projects/habulus-og/wellness-night.jpg", cap: "Living spaces" },
      { src: "/projects/habulus-og/skyline.jpg", night: "/projects/habulus-og/skyline-night.jpg", cap: "Towers & gardens" },
    ],
    masterPlan: { src: "/projects/habulus-og/master-plan.jpg", night: "/projects/habulus-og/master-plan-night.jpg", caption: "Master plan as shown in the developer's brochure. Areas marked “Future development” are not part of this offering." },
    amenityKey: habulusAmenityKey,
    proximity: [
      { range: "0–5 min", title: "The Core", blurb: "Walk-to-work, emergency healthcare and daily essentials.", work: ["Genpact", "Velankani Tech Park"], education: ["Treamis World School"], healthcare: ["Kauvery Hospital"] },
      { range: "5–10 min", title: "The Connected Hub", blurb: "Tech expansions, management institutes and family healthcare.", work: ["Tech Mahindra", "HCL Technologies"], education: ["BTL Institute of Technology"], healthcare: ["Ramakrishna Smart Hospital"] },
      { range: "10–15 min", title: "The Extended Network", blurb: "International schooling, health cities and lifestyle hubs.", work: ["Biocon Park"], education: ["SIBM", "Candor International School", "Edify School"], healthcare: ["Mazumdar Shaw Medical Center"] },
    ],
  },
  {
    slug: "habulus-tranquil",
    name: "Habulus Tranquil",
    category: "Residential",
    type: "Apartment",
    status: "Ongoing",
    region: "south-bengaluru",
    locality: "Vabasandra, Bommasandra",
    startingPrice: null,
    tagline: "Escape the ordinary — 524 homes across 5 acres in Vabasandra, Bommasandra, near Electronic City Phase 1.",
    overview:
      "Habulus Tranquil is a residential community of 2, 2.5 and 3 BHK apartments in Vabasandra, Bommasandra, in the Electronic City Phase 1 area of South Bengaluru. Spread across 5 acres, it comprises four towers of B+S+17 floors with 524 homes, planned around natural light, ventilation and privacy — with zero common walls in the 2 and 3 BHK homes, Vastu-compliant planning, MIVAN construction technology and a 25,000 sq ft multi-level clubhouse.",
    specs: [
      { label: "Land parcel", value: "5 acres" },
      { label: "Towers", value: "4 residential towers, B+S+17 floors" },
      { label: "Total units", value: "524 homes" },
      { label: "Configurations", value: "2, 2.5 & 3 BHK" },
      { label: "Home planning", value: "100% Vastu-compliant, zero common walls (2 & 3 BHK)" },
      { label: "Clubhouse", value: "25,000 sq ft multi-level clubhouse" },
      { label: "Amenities", value: "40+ lifestyle amenities" },
      { label: "Possession", value: null },
    ],
    floorPlans: [],
    amenities: [
      "25,000 sq ft multi-level clubhouse", "Swimming pool", "Landscaped surroundings", "Outdoor spaces for evenings and weekends",
      "Naturally ventilated, light-filled homes", "MIVAN construction technology",
    ],
    locationAdvantages: [
      "Employment hubs nearby include Infosys, Bosch, HCL, Tech Mahindra and Siemens",
      "Schools nearby include Euro International School, Rashtrotthana Vidya Kendra, Treamis International School and National Public School",
      "Healthcare nearby includes Neolife Healthcare, Shree Vinayaka Multispeciality, Cloudnine Hospital and Narayana Health City",
      "Shopping and leisure nearby include DMart, Village Hypermarket and M5 Mall",
    ],
    connectivity: [
      "Hosur Road and the NICE Road",
      "Namma Metro Yellow Line",
    ],
    rera: null,
    brochureUrl: null,
    art: { hue: 150, variant: 1 },
    isPlaceholder: false,
    image: "/projects/habulus-tranquil/corner-day.webp",
    imageNight: "/projects/habulus-tranquil/corner-night.webp",
    heroImage: "/projects/habulus-tranquil/bird-day.webp",
    heroImageNight: "/projects/habulus-tranquil/bird-night.webp",
    developer: "Habulus",
    source: "Details on this page are taken from the developer's published project page for Habulus Tranquil. Visualisations are artistic impressions for illustration only and do not form part of any offer or contract. Confirm price, areas, possession and RERA registration with the developer before you decide.",
    detailedSpecs: [
      { group: "Structure", items: [
        { title: "RCC frame", text: "Seismic Zone II-compliant", icon: "frame" },
        { title: "MIVAN formwork", text: "Aluminium formwork construction", icon: "formwork" },
        { title: "3000–3200 mm floor-to-floor", text: "Floor-to-floor approximately 3000–3200 mm", icon: "height" },
      ] },
      { group: "Finishes", items: [
        { title: "Teak main door", text: "Teak main door with digital lock", icon: "door" },
        { title: "Aluminium windows", text: "Aluminium sliding windows with mosquito mesh provision", icon: "window" },
        { title: "Vitrified flooring", text: "Premium vitrified tile flooring", icon: "floor" },
        { title: "Wooden flooring", text: "Master bedroom wooden flooring", icon: "wood" },
        { title: "Sanitary ware", text: "Kohler / Roca sanitary ware", icon: "sanitary" },
      ] },
      { group: "Power & Lifts", items: [
        { title: "3-phase power", text: "Per apartment", icon: "bolt" },
        { title: "FRLS copper wiring", text: "FRLS copper wiring", icon: "wiring" },
        { title: "Modular switches", text: "Modular switches (Schneider / Legrand or equivalent)", icon: "switch" },
        { title: "100% DG backup", text: "For common areas", icon: "generator" },
        { title: "1 KVA backup", text: "Per apartment", icon: "plug" },
      ] },
      { group: "Safety & Security", items: [
        { title: "CCTV", text: "CCTV surveillance", icon: "cctv" },
        { title: "Intercom", text: "Intercom connectivity", icon: "intercom" },
        { title: "Panic button", text: "Panic button in lifts", icon: "alarm" },
        { title: "Digital entry", text: "MyGate-type digital entry", icon: "phone" },
        { title: "Fire-fighting", text: "NBC-compliant system", icon: "fire" },
      ] },
      { group: "Sustainability", items: [
        { title: "STP", text: "Sewage treatment plant", icon: "stp" },
        { title: "Organic waste converter", text: "On-site organic waste processing (OWC)", icon: "recycle" },
        { title: "Rainwater harvesting", text: "Rainwater harvesting", icon: "rain" },
      ] },
    ],
    stats: [
      { value: "524", label: "Homes" },
      { value: "5", label: "Acres" },
      { value: "4", label: "Towers" },
      { value: "B+S+17", label: "Floors" },
      { value: "25,000", label: "Sq ft clubhouse" },
      { value: "40+", label: "Amenities" },
    ],
    lifestyleGallery: [
      { src: "/projects/habulus-tranquil/front-day.webp", night: "/projects/habulus-tranquil/front-night.webp", cap: "Tower elevation" },
      { src: "/projects/habulus-tranquil/corner-day.webp", night: "/projects/habulus-tranquil/corner-night.webp", cap: "Street view" },
      { src: "/projects/habulus-tranquil/bird-day.webp", night: "/projects/habulus-tranquil/bird-night.webp", cap: "Aerial view" },
      { src: "/projects/habulus-tranquil/elevation.webp", night: "/projects/habulus-tranquil/elevation-night.webp", cap: "Tower facade" },
      { src: "/projects/habulus-tranquil/entrance.webp", night: "/projects/habulus-tranquil/entrance-night.webp", cap: "Entrance" },
    ],
  },
  {
    slug: "yuva-utsav",
    name: "Yuva Utsav",
    category: "Residential",
    type: "Apartment",
    status: "Ongoing",
    region: "south-bengaluru",
    locality: "Hosur Road, near Hebbagudi Metro (to be confirmed)",
    startingPrice: null,
    tagline: "Premium 1, 2 and 3 BHK apartments with a grand clubhouse, 1 km walking track and quick access to Hosur Road.",
    overview:
      "Yuva Utsav is a residential apartment community by Yuva Group, planned for modern living with a grand clubhouse, indoor and outdoor sports, a swimming pool and landscaped greens. Each typical floor has 11 homes of 1, 2 and 3 BHK, ranging from 622 to 1,449 sq ft, with a single 6-passenger lift and a 100% power backup. The project sits on the Hosur Road corridor, about 1.2 km from Hebbagudi Metro.",
    specs: [
      { label: "Developer", value: "Yuva Group" },
      { label: "Configurations", value: "1, 2 & 3 BHK" },
      { label: "Homes per typical floor", value: "11" },
      { label: "Apartment sizes", value: "622 – 1,449 sq ft" },
      { label: "Structure", value: "RCC frame, AAC block walls" },
      { label: "Lift", value: "6-passenger lift" },
      { label: "Power", value: "100% backup" },
      { label: "Possession", value: null },
    ],
    floorPlans: [
      { label: "1 BHK · East", size: "622 sq ft" },
      { label: "1 BHK · West", size: "661 sq ft" },
      { label: "2 BHK · North", size: "1,088 sq ft" },
      { label: "2 BHK · East", size: "1,020 sq ft" },
      { label: "2 BHK · East", size: "1,111 sq ft" },
      { label: "2 BHK · North", size: "1,147 sq ft" },
      { label: "3 BHK · East", size: "1,271 sq ft" },
      { label: "3 BHK · East", size: "1,331 sq ft" },
      { label: "3 BHK · North", size: "1,417 sq ft" },
      { label: "3 BHK · East", size: "1,438 sq ft" },
      { label: "3 BHK · North", size: "1,449 sq ft" },
    ],
    amenities: [
      "Grand clubhouse", "Swimming pool", "Indoor and outdoor fitness", "Modern gym", "Indoor and outdoor sports",
      "Kids' play areas", "Multipurpose hall", "1 km walking track", "Green landscape", "School bus waiting lounge",
      "Chess, carrom and table tennis", "Rainwater harvesting", "24x7 security", "100% power backup",
    ],
    locationAdvantages: [
      "Technology employers nearby include Infosys, HP, Velankani, TCS and Timken, about 3.5 km away",
      "Schools nearby include Christ and Trinity World School (1.5 km), Symbiosis and PES University (2.5 km)",
      "Healthcare nearby includes Narayana Hrudayalaya and Vimalaya Hospital, about 2 km away",
      "D'Mart about 2 km away, with banks within 2 km",
    ],
    connectivity: [
      "Hebbagudi Metro, 1.2 km (about 5 min)",
      "Bangalore–Hosur Main Road (NH-7), 1.0 km (about 4 min)",
      "Elevated Expressway flyover, 3.5 km",
    ],
    rera: null,
    brochureUrl: null,
    art: { hue: 28, variant: 2 },
    isPlaceholder: false,
    developer: "Yuva Group",
    source: "Details on this page are taken from the developer's published Yuva Utsav page. The images shown are representative stock photographs, not the project. Exact location, price, possession and RERA registration are not published there; confirm them with the developer before you decide.",
    detailedSpecs: [
      { group: "Structure", items: [
        { title: "RCC frame", text: "RCC framed structure", icon: "frame" },
        { title: "AAC block walls", text: "6 inch external and 4 inch internal walls", icon: "wall" },
        { title: "Lime plastering", text: "Lime-rendered plastering, cement-paint exterior", icon: "plaster" },
      ] },
      { group: "Finishes", items: [
        { title: "Vitrified tiles", text: "Hall and dining; ceramic tiles elsewhere", icon: "tiles" },
        { title: "Toilets", text: "Ceramic dado to 7 ft with CP fittings (Johnson / ESS)", icon: "sanitary" },
        { title: "Kitchen", text: "30 mm granite counter, stainless steel sink, exhaust-fan provision", icon: "kitchen" },
      ] },
      { group: "Services", items: [
        { title: "Lift", text: "One 6-passenger lift", icon: "lift" },
        { title: "100% power backup", text: "Generator backup", icon: "generator" },
        { title: "Plumbing", text: "ASTRAL pipes, CERA sanitary ware", icon: "pipe" },
        { title: "Water", text: "Borewell, sump and Sintex tanks", icon: "tank" },
      ] },
    ],
  },
  {
    slug: "yuva-sunshine",
    name: "Yuva Sunshine",
    category: "Residential",
    type: "Apartment",
    status: "Ongoing",
    region: "south-bengaluru",
    locality: "Chandapura–Anekal Main Road (exact address to be confirmed)",
    startingPrice: null,
    tagline: "65 affordable apartments amid greenery, with a clubhouse, swimming pool and 1 km walking track near the Chandapura–Anekal Main Road.",
    overview:
      "Yuva Sunshine is a residential apartment community by Yuva Group with just 65 flats, planned to be stylish yet affordable for modern families. The homes sit amid greenery near the Chandapura–Anekal Main Road, with a grand clubhouse, swimming pool, indoor and outdoor sports, a banquet hall and a 1 km walking track. Construction is a premium RCC frame with solid AAC block walls, concealed ASTRAL plumbing and CERA sanitary fittings, with 100% power backup.",
    specs: [
      { label: "Developer", value: "Yuva Group" },
      { label: "Total homes", value: "65 flats" },
      { label: "Configurations", value: "1, 2 & 3 BHK" },
      { label: "Apartment sizes", value: "622 – 1,449 sq ft (typical floor)" },
      { label: "Structure", value: "RCC frame, solid AAC block walls" },
      { label: "Power", value: "100% backup" },
      { label: "Possession", value: null },
    ],
    floorPlans: [
      { label: "1 BHK · East", size: "622 sq ft" },
      { label: "1 BHK · West", size: "661 sq ft" },
      { label: "2 BHK · North", size: "1,088 sq ft" },
      { label: "2 BHK · East", size: "1,020 sq ft" },
      { label: "2 BHK · East", size: "1,111 sq ft" },
      { label: "2 BHK · North", size: "1,147 sq ft" },
      { label: "3 BHK · East", size: "1,271 sq ft" },
      { label: "3 BHK · East", size: "1,331 sq ft" },
      { label: "3 BHK · North", size: "1,417 sq ft" },
      { label: "3 BHK · East", size: "1,438 sq ft" },
      { label: "3 BHK · North", size: "1,449 sq ft" },
    ],
    amenities: [
      "Grand clubhouse", "Swimming pool", "Indoor and outdoor fitness", "Modern gym", "Indoor and outdoor sports",
      "Kids' play areas", "Banquet hall", "Multipurpose hall", "1 km walking track", "Green landscape",
      "School bus waiting lounge", "Rainwater harvesting", "24x7 security", "100% power backup",
    ],
    locationAdvantages: [
      "Located near the Chandapura–Anekal Main Road, with connectivity to key parts of Bengaluru as stated by the developer",
    ],
    connectivity: [
      "Chandapura–Anekal Main Road",
    ],
    rera: null,
    brochureUrl: null,
    art: { hue: 44, variant: 0 },
    isPlaceholder: false,
    image: "photo-1600607687920-4e2a09cf159d",
    heroImage: "photo-1600607687920-4e2a09cf159d",
    developer: "Yuva Group",
    source: "Details on this page are taken from the developer's published Yuva Sunshine page. The images shown are representative stock photographs, not the project. The unit sizes are the developer's typical-floor list; exact location, price, possession and RERA registration are not published there, so please confirm them with the developer before you decide.",
    detailedSpecs: [
      { group: "Structure", items: [
        { title: "RCC frame", text: "Premium RCC framed structure", icon: "frame" },
        { title: "AAC block walls", text: "6 inch external and 4 inch internal lightweight AAC blocks", icon: "wall" },
        { title: "Plastering", text: "Smooth lime-rendered interiors; sponge finish with cement paint outside", icon: "plaster" },
      ] },
      { group: "Finishes", items: [
        { title: "Toilets", text: "White Johnson sanitary fittings; Johnson Continental CP fittings and taps", icon: "sanitary" },
        { title: "Kitchen", text: "30 mm granite counter top with stainless steel sink", icon: "kitchen" },
        { title: "Main entrance", text: "Decorated as per the architect's design", icon: "door" },
      ] },
      { group: "Services", items: [
        { title: "100% power backup", text: "Backup for the community", icon: "generator" },
        { title: "Plumbing", text: "Concealed ASTRAL PVC pipes with CP end fittings; CERA sanitary ware", icon: "pipe" },
        { title: "Water", text: "Borewell, underground sump and overhead Sintex tank", icon: "tank" },
      ] },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const formatPrice = (n: number | null) => {
  if (n == null) return "Price on request";
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr onwards`;
  return `₹${(n / 1e5).toFixed(0)} L onwards`;
};

export const budgetBands = [
  { label: "Any budget", min: 0, max: Infinity },
  { label: "Under ₹1 Cr", min: 0, max: 1e7 },
  { label: "₹1 Cr – ₹3 Cr", min: 1e7, max: 3e7 },
  { label: "Above ₹3 Cr", min: 3e7, max: Infinity },
];
