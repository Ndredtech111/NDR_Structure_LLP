/**
 * Company details. Every value marked PLACEHOLDER must be replaced with
 * verified information before launch. `isPlaceholder` fields drive visible
 * "to be confirmed" labels on the site.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const company = {
  name: "NDR Structure LLP",
  shortName: "NDR Structure",
  tagline: "Building Trust. Shaping Better Real Estate Experiences.",
  description:
    "NDR Structure LLP is a Bengaluru real estate firm offering thoughtfully selected residential, commercial and land opportunities, with transparent guidance at every step.",
  phones: [
    { value: "+91 87223 55999", tel: "+918722355999" },
    { value: "+91 81500 78999", tel: "+918150078999" },
  ],
  phone: { value: "+91 87223 55999", tel: "+918722355999", isPlaceholder: false },
  whatsapp: { number: "918722355999", isPlaceholder: false },
  email: { value: "info@ndrstructurellp.com", isPlaceholder: false },
  address: {
    lines: ["#415, 8th Cross, 8th Main, Sunshine Layout", "BTM 2nd Stage, Bangalore, Karnataka 560076"],
    street: "#415, 8th Cross, 8th Main, Sunshine Layout, BTM 2nd Stage",
    locality: "Bangalore",
    region: "Karnataka",
    postalCode: "560076",
    isPlaceholder: false,
  },
  hours: "Mon – Sat, 9:30 am – 6:30 pm",
  // Exact pin of the office on Google Maps (latitude,longitude) and the shareable link.
  mapQuery: "NDR INFOTECH @12.9134455,77.6073793",
  mapsUrl: "https://maps.app.goo.gl/pt6GCAHqLNrLdmKY7",
  llpin: { value: "[LLPIN — to be provided]", isPlaceholder: true },
  social: [] as { label: string; href: string }[],
};

export const whatsappLink = (text = "Hello NDR Structure LLP, I would like to enquire about a property.") =>
  `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const nav = {
  main: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Projects",
      href: "/projects",
      children: [
        { label: "All Projects", href: "/projects", desc: "Browse every listing" },
        { label: "Residential", href: "/projects?category=Residential", desc: "Apartments & villas" },
        { label: "Ongoing", href: "/projects?status=Ongoing", desc: "Currently under development" },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Residential Properties", href: "/services/residential", desc: "Homes, apartments, villas" },
        { label: "Commercial Properties", href: "/services/commercial", desc: "Workspaces & retail" },
        { label: "Land & Plots", href: "/services/land-plots", desc: "Plotted developments" },
        { label: "Property Consultation", href: "/services/property-consultation", desc: "Guided selection" },
        { label: "Investment Advisory", href: "/services/investment-advisory", desc: "Research-led guidance" },
      ],
    },
    { label: "Locations", href: "/locations" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "RERA Disclosures", href: "/rera-disclosures" },
  ],
};
