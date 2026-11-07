import { MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "../data/site";

/** Always-visible call + WhatsApp shortcuts for easy mobile conversions. */
export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      <a href={`tel:${SITE.phones[0]}`} aria-label="Call Vasisth" className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-brand-gold shadow-lift ring-2 ring-brand-gold sm:hidden">
        <Phone size={22} />
      </a>
      <a href={waLink("Hello Vasisth, I have an enquiry.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-navy shadow-lift transition hover:bg-brand-gold">
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
