import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import ContactScene from "@/components/ui/ContactScene";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EnquiryForm from "@/components/forms/EnquiryForm";
import EnquiryCollage from "@/components/forms/EnquiryCollage";
import { company, whatsappLink } from "@/data/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Contact Us", description: "Contact NDR Structure LLP in Bengaluru — enquiries, consultations and site visit requests.", path: "/contact" });

export default function Contact() {
  const items = [
    { i: Phone, t: "Phone", v: company.phones[0].value, href: `tel:${company.phones[0].tel}`, more: company.phones.slice(1) },
    { i: Mail, t: "Email", v: company.email.value, href: `mailto:${company.email.value}` },
    { i: MapPin, t: "Office", v: company.address.lines.join(", "), href: company.mapsUrl },
    { i: Clock, t: "Hours", v: company.hours },
    { i: MessageCircle, t: "WhatsApp", v: "Start a chat", href: whatsappLink() },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your next property." text="Book a consultation, request a site visit or simply ask a question." art={{ hue: 38, variant: 0 }} scene={<ContactScene />} crumbs={[{ label: "Contact" }]} />
      <section className="py-12 md:py-16">
        <div className="container-x">
          <div className="enq-card grid gap-8 border border-ink/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(0,0,0,.35)] md:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10" id="visit" style={{ scrollMarginTop: "7rem" }}>
            <EnquiryForm formName="contact" title="Enquiry & site visit request" />
            <div className="min-h-[24rem] lg:min-h-0"><EnquiryCollage location="BTM 2nd Stage, Bengaluru" /></div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <SectionHeading eyebrow="Reach us" title="Contact details" />
              <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {items.map(({ i: Icon, t, v, href, more }) => (
                  <li key={t} className="flex gap-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/60"><Icon size={18} className="text-gold-dark" /></span>
                    <div><p className="eyebrow">{t}</p>{href ? <a href={href} className="mt-1 block break-words hover:text-gold-dark" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v}</a> : <p className="mt-1">{v}</p>}{more?.map((m) => <a key={m.tel} href={`tel:${m.tel}`} className="mt-1 block hover:text-gold-dark">{m.value}</a>)}</div></li>
                ))}
              </ul>
            </div>
            <div className="w-full max-w-[22rem] self-start">
              <div aria-label="Map" className="aspect-square w-full max-w-[22rem] self-start overflow-hidden rounded-2xl border border-ink/10 bg-ink/5">
                <iframe title="Map of our BTM office" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=17&output=embed`} />
              </div>
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium hover:text-gold-dark"><MapPin size={16} />Open in Google Maps / get directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
