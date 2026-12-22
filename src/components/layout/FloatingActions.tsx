import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/company";

export default function FloatingActions() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-ink p-3.5 text-white shadow-xl ring-2 ring-gold transition hover:scale-110">
      <MessageCircle size={26} />
    </a>
  );
}
