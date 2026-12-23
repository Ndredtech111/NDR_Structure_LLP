import Link from "next/link";
import Reveal from "./Reveal";
import { whatsappLink } from "@/data/company";

export default function CtaBand({ title = "Let's find the right property for you.", text = "Speak with our team for a no-obligation conversation about your requirements." }: { title?: string; text?: string }) {
  return (
    <section className="bg-ink py-20 text-white md:py-28">
      <Reveal className="container-x text-center">
        <p className="eyebrow mb-4 !text-gold">Begin a conversation</p>
        <h2 className="mx-auto max-w-3xl text-3xl md:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-white/65">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/contact#visit" className="btn btn-gold">Book a Consultation</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-white">WhatsApp Us</a>
        </div>
      </Reveal>
    </section>
  );
}
