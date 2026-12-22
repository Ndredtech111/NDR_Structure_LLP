import Link from "next/link";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { company, nav, whatsappLink } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5 lg:py-20">
        <div className="lg:col-span-2">
          <Image src={asset("/brand/logo-light.png")} alt="NDR Structure LLP" width={96} height={104} unoptimized className="h-24 w-auto" />
          <p className="mt-6 max-w-sm font-serif text-xl text-white">{company.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{company.description}</p>
        </div>
        <div>
          <h3 className="eyebrow mb-5 !font-sans !text-gold">Explore</h3>
          <ul className="space-y-3 text-sm">
            {nav.main.map((n) => <li key={n.href}><Link className="hover:text-gold" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-gold" href="/careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5 !font-sans !text-gold">Services</h3>
          <ul className="space-y-3 text-sm">
            {services.map((s) => <li key={s.slug}><Link className="hover:text-gold" href={`/services/${s.slug}`}>{s.title}</Link></li>)}
          </ul>
          <h3 className="eyebrow mb-5 mt-8 !font-sans !text-gold">Locations</h3>
          <ul className="space-y-3 text-sm">
            {locations.map((l) => <li key={l.slug}><Link className="hover:text-gold" href={`/locations/${l.slug}`}>{l.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5 !font-sans !text-gold">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /><span className="flex flex-col gap-1">{company.phones.map((ph) => <a key={ph.tel} href={`tel:${ph.tel}`}>{ph.value}</a>)}</span></li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /><a href={`mailto:${company.email.value}`} className="break-all">{company.email.value}</a></li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /><span>{company.address.lines.join(", ")}</span></li>
            <li className="flex gap-3"><MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a></li>
          </ul>
          <p className="mt-4 text-xs text-gold/80">Email address is a placeholder pending verification.</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.legal.map((l) => <li key={l.href}><Link className="hover:text-gold" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </div>
        <p className="container-x pb-8 text-[0.7rem] leading-relaxed text-white/40">
          Images and project details shown are illustrative placeholders. Project information, pricing and approvals are subject to confirmation; please verify RERA registration on the Karnataka RERA website before making any decision.
        </p>
      </div>
    </footer>
  );
}
