import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { SITE, waLink } from "../data/site";

const card = "flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition hover:shadow-lift";
const iconBox = "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-brand-orange";

export default function Contact() {
  return (
    <section id="contact" className="section-y bg-surface">
      <div className="container-x">
        <SectionHeading title="Let's Plan Something Amazing Together!" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {SITE.phones.map((p) => (
                <a key={p} href={`tel:${p}`} className={card}>
                  <span className={iconBox}><Phone size={22} /></span>
                  <span><span className="block text-xs text-muted">Phone</span><span className="font-semibold text-navy">{p}</span></span>
                </a>
              ))}
            </div>
            <a href={`mailto:${SITE.email}`} className={card}>
              <span className={iconBox}><Mail size={22} /></span>
              <span className="min-w-0"><span className="block text-xs text-muted">Email</span><span className="break-all font-semibold text-navy">{SITE.email}</span></span>
            </a>
            <div className={card}>
              <span className={iconBox}><MapPin size={22} /></span>
              <address className="not-italic">
                <span className="block text-xs text-muted">Address</span>
                <span className="font-semibold leading-relaxed text-navy">{SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</span>
              </address>
            </div>
            <a href={waLink("Hello Vasisth, I have an enquiry.")} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              <MessageCircle size={18} /> WhatsApp Enquiry
            </a>
            <div className="overflow-hidden rounded-2xl shadow-card">
              <iframe title="Vasisth location on Google Maps" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72" allowFullScreen />
            </div>
          </Reveal>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </div>
    </section>
  );
}
