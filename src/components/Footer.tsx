import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import logo from "../assets/logo.jpeg";
import {
  FINANCIAL_SERVICES,
  NAV_LINKS,
  SITE,
  TRAVEL_SERVICES,
  waLink,
} from "../data/site";

const head = "mb-4 font-display text-lg font-semibold text-brand-orange";
const link = "text-sm text-white/70 transition hover:text-brand-gold";

export default function Footer() {
  const social =
    "flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-orange hover:text-navy";

  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">

        {/* Brand Column */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <img
            src={logo}
            alt="Vasisth logo"
            className="h-28 w-28 rounded-md object-cover"
          />

          <div className="mt-3">
            <p className="font-display text-xl font-semibold text-brand-orange">
              VASISTH – {SITE.subtitle}
            </p>
            <p className="text-sm text-brand-gold">{SITE.tagline}</p>
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={social}
            >
              <MessageCircle size={18} />
            </a>
            <a href={SITE.social.facebook} aria-label="Facebook" className={social}>
              <Facebook size={18} />
            </a>
            <a href={SITE.social.instagram} aria-label="Instagram" className={social}>
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={head}>Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.hash}>
                <Link to={`/${l.hash}`} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Travel Services */}
        <div>
          <h4 className={head}>Travel Services</h4>
          <ul className="space-y-2">
            {TRAVEL_SERVICES.map((s) => (
              <li key={s.title}>
                <Link to="/#services" className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Financial Services */}
        <div>
          <h4 className={head}>Financial Services</h4>
          <ul className="space-y-2">
            {FINANCIAL_SERVICES.map((s) => (
              <li key={s.title}>
                <Link to="/#services" className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className={head}>Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            {SITE.phones.map((p) => (
              <li key={p}>
                <a
                  href={`tel:${p}`}
                  className="flex items-center gap-2 hover:text-brand-gold"
                >
                  <Phone size={15} className="shrink-0 text-brand-orange" />
                  {p}
                </a>
              </li>
            ))}

            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-2 break-all hover:text-brand-gold"
              >
                <Mail size={15} className="mt-0.5 shrink-0 text-brand-orange" />
                {SITE.email}
              </a>
            </li>

            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-brand-orange" />
              <span>{SITE.addressLines.join(" ")}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © 2026 Vasisth Travel &amp; Financial Services. All Rights Reserved.
      </div>
    </footer>
  );
}
