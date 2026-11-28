import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";
import { NAV_LINKS, SITE, waLink } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy shadow-lg shadow-navy/30">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/#home" onClick={close} className="flex min-w-0 items-center gap-3">
          <img src={logo} alt="Vasisth Travel and Financial Services logo" className="h-11 w-11 shrink-0 rounded-md object-cover lg:h-14 lg:w-14" />
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-xl font-semibold tracking-wide text-brand-orange lg:text-2xl">{SITE.name}</span>
            <span className="block truncate text-[10px] text-white/70 sm:text-xs">{SITE.subtitle}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <Link key={l.hash} to={`/${l.hash}`} className="text-sm font-medium text-white/85 transition hover:text-brand-gold">
              {l.label}
            </Link>
          ))}
        </nav>


        <div className="flex items-center gap-2">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href={waLink("Hello Vasisth, I would like to plan a trip.")}
            target="_blank" rel="noopener noreferrer"
            className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Plan Your Trip
          </motion.a>
          {/* <a href={`tel:${SITE.phones[0]}`} aria-label="Call Vasisth" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-navy sm:hidden">
            <Phone size={18} />
          </a> */}
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-navy-dark lg:hidden"
          >
            <nav className="container-x flex flex-col py-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((l) => (
                <Link key={l.hash} to={`/${l.hash}`} onClick={close} className="border-b border-white/5 py-3 text-base font-medium text-white/90 hover:text-brand-gold">
                  {l.label}
                </Link>
              ))}
              <a href={waLink("Hello Vasisth, I would like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="btn-primary my-4">
                Plan Your Trip
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
