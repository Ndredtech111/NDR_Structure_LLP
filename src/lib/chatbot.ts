import { company, whatsappLink } from "@/data/company";
import { projects, formatPrice, type Project } from "@/data/projects";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export interface Reply { text: string; links?: { label: string; href: string; external?: boolean }[] }

const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));

const projectLinks = (p: Project) => [{ label: `Open ${p.name}`, href: `/projects/${p.slug}` }, { label: "Book a site visit", href: "/contact" }];

function projectReply(p: Project, q: string): Reply {
  const sizes = p.floorPlans.filter((f) => f.size).map((f) => `${f.label}: ${f.size}`);
  if (has(q, "size", "sq ft", "sqft", "bhk", "plan", "area", "configuration", "flat", "unit")) {
    const conf = p.specs.find((s) => s.label === "Configurations")?.value;
    return {
      text: sizes.length
        ? `${p.name} homes (${conf ?? "configurations to be confirmed"}):\n${sizes.join("\n")}`
        : `${p.name} offers ${conf ?? "configurations to be confirmed"}. Individual unit sizes are not listed on this site yet — please ask our team for the plans.`,
      links: projectLinks(p),
    };
  }
  if (has(q, "price", "cost", "budget", "rate")) return { text: `${p.name}: ${formatPrice(p.startingPrice)}. Our team can share a detailed cost sheet.`, links: projectLinks(p) };
  if (has(q, "rera")) return { text: `RERA number for ${p.name}: ${p.rera ?? "to be confirmed"}. Please verify any registration on the Karnataka RERA website before paying anything.`, links: [{ label: "RERA information", href: "/rera-disclosures" }] };
  if (has(q, "amenit", "facilit", "club", "pool", "gym")) return { text: `${p.name} amenities: ${p.amenities.slice(0, 10).join(", ")}.`, links: projectLinks(p) };
  if (has(q, "location", "where", "near", "metro", "connect", "address")) {
    return { text: `${p.name} is at ${p.locality ?? "a location to be confirmed"}.\n${[...p.connectivity].slice(0, 3).join("\n")}`, links: projectLinks(p) };
  }
  return {
    text: `${p.name} — ${p.category} ${p.type}, ${p.status}${p.locality ? `, ${p.locality}` : ""}.\n${p.tagline}`,
    links: projectLinks(p),
  };
}

export function answer(input: string): Reply {
  const q = input.toLowerCase().replace(/[^\p{L}\p{N}\s'./+-]/gu, " ").replace(/\s+/g, " ").trim();
  if (!q) return { text: "Please type a question, for example “Where is your office?” or “Tell me about Habulus Tranquil”." };

  const named = projects.find((p) => q.includes(p.name.toLowerCase()) || q.includes(p.slug.replace(/-/g, " ")) ||
    p.name.toLowerCase().split(" ").filter((w) => w.length > 3).some((w) => w !== "habulus" && q.includes(w)));
  if (named) return projectReply(named, q);

  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q))
    return { text: `Hello! I'm the ${company.shortName} assistant. Ask me about our projects, unit sizes, services, locations, office hours or how to reach us.` };

  if (has(q, "plot", "land", "site size", "sq yd", "sqyd", "30x40", "40x60", "dimension"))
    return {
      text: "We don't list individual plot sizes or plotted layouts on the website right now. Our Land & Plots service covers plotted developments, and our team can tell you what is currently available and the plot sizes.",
      links: [{ label: "Land & Plots service", href: "/services/land-plots" }, { label: "Ask on WhatsApp", href: whatsappLink("Hello, I would like to know about available plots and plot sizes."), external: true }],
    };

  if (has(q, "phone", "call", "number", "contact", "mobile", "whatsapp", "email", "mail", "reach"))
    return {
      text: `Call us: ${company.phones.map((p) => p.value).join(" or ")}\nWhatsApp: ${company.phones[0].value}\nEmail: ${company.email.isPlaceholder ? "to be announced — please call or WhatsApp for now" : company.email.value}\nHours: ${company.hours}`,
      links: [{ label: "WhatsApp us", href: whatsappLink(), external: true }, { label: "Contact page", href: "/contact" }],
    };

  if (has(q, "address", "office", "visit", "direction", "map", "where are you", "located", "find you"))
    return { text: `Our office: ${company.address.lines.join(", ")}.\nHours: ${company.hours}.`, links: [{ label: "Contact & map", href: "/contact" }] };

  if (has(q, "hour", "timing", "open", "close", "when"))
    return { text: `We are available ${company.hours}.`, links: [{ label: "Book a site visit", href: "/contact" }] };

  if (has(q, "rera")) return { text: "Always verify a project's RERA registration on the Karnataka RERA website before paying anything. We list the RERA number for each project once it is confirmed.", links: [{ label: "RERA information", href: "/rera-disclosures" }] };

  if (has(q, "price", "cost", "budget", "cheap", "afford", "emi", "loan"))
    return { text: "Prices are shared on request and depend on the unit, floor and current offers. Tell us your budget and preferred area and our team will suggest options.", links: [{ label: "Enquire now", href: "/contact" }] };

  if (has(q, "ongoing", "project", "apartment", "flat", "home", "residential", "villa", "property", "properties", "buy", "available", "listing")) {
    return {
      text: `Current projects:\n${projects.map((p) => `• ${p.name} — ${p.status}, ${p.locality ?? p.region}`).join("\n")}\n\nAsk about any of them for sizes, amenities or location.`,
      links: [{ label: "All projects", href: "/projects" }, ...projects.map((p) => ({ label: p.name, href: `/projects/${p.slug}` }))],
    };
  }

  const loc = locations.find((l) => q.includes(l.name.toLowerCase()) || l.areas.some((a) => q.includes(a.toLowerCase())));
  if (loc) {
    const here = projects.filter((p) => p.region === loc.slug);
    return { text: `${loc.name}: ${loc.summary}${here.length ? `\nProjects here: ${here.map((p) => p.name).join(", ")}.` : ""}`, links: [{ label: `${loc.name} page`, href: `/locations/${loc.slug}` }] };
  }
  if (has(q, "location", "area", "bangalore", "bengaluru", "south", "east", "north"))
    return { text: `We work across Bengaluru: ${locations.map((l) => l.name).join(", ")}.`, links: [{ label: "All locations", href: "/locations" }] };

  const svc = services.find((s) => q.includes(s.title.toLowerCase().split(" ")[0]) && s.title.toLowerCase().split(" ")[0].length > 4);
  if (svc) return { text: `${svc.title}: ${svc.short}`, links: [{ label: svc.title, href: `/services/${svc.slug}` }] };
  if (has(q, "service", "consult", "invest", "advis", "commercial", "office space"))
    return { text: `Our services:\n${services.map((s) => `• ${s.title} — ${s.short}`).join("\n")}`, links: [{ label: "All services", href: "/services" }] };

  if (has(q, "about", "company", "who are you", "ndr", "llp", "trust", "team"))
    return { text: `${company.name} — ${company.tagline}\n${company.description}`, links: [{ label: "About us", href: "/about" }] };

  if (has(q, "career", "job", "work with", "hiring", "vacanc")) return { text: "You can see openings and apply on our Careers page.", links: [{ label: "Careers", href: "/careers" }] };

  return {
    text: "I can help with our projects, unit sizes, services, locations, office address, hours and contact details. For anything else, our team will be glad to help directly.",
    links: [{ label: "Contact us", href: "/contact" }, { label: "WhatsApp", href: whatsappLink(`Hello, I have a question: ${input.slice(0, 200)}`), external: true }],
  };
}

export const suggestions = ["Show your projects", "Contact details", "Where is your office?", "Plot sizes", "Unit sizes in Yuva Utsav", "Your services"];
