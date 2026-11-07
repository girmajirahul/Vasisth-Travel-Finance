import { useState } from "react";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import CompassDecor from "./CompassDecor";
import { waLink } from "../data/site";

const IMG_MAIN = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80";
const IMG_PLANE = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80";
const IMG_CITY = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80";

function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`bg-gradient-to-br from-navy-light to-brand-orange/60 ${className}`} role="img" aria-label={alt} />
  ) : (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy">
      <CompassDecor className="pointer-events-none absolute -left-24 top-10 h-72 w-72 opacity-10" />
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 opacity-15">
        <CompassDecor className="h-full w-full" />
      </motion.div>

      <div className="container-x relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-brand-gold">
            <span className="h-px w-8 bg-brand-gold" /> YOUR JOURNEY STARTS HERE
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Explore The <span className="text-brand-orange">World With Us.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            From exciting holiday destinations and international flight bookings to financial assistance and global payments, Vasisth makes your journey easier and more convenient.
          </p>
          <p className="mt-4 font-display text-xl text-brand-gold">Plan Your Vacations Now!</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href={waLink("Hello Vasisth, I would like to plan a vacation.")}
              target="_blank" rel="noopener noreferrer" className="btn-primary">
              Plan Your Vacation
            </motion.a>
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#services" className="btn-outline">
              Explore Our Services
            </motion.a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl">
          <div className="grid grid-cols-5 grid-rows-5 gap-3 sm:gap-4">
            <Photo src={IMG_MAIN} alt="Tropical beach destination" className="col-span-3 row-span-5 h-72 w-full rounded-[2rem] rounded-tr-[5rem] shadow-2xl sm:h-[28rem]" />
            <Photo src={IMG_PLANE} alt="Airplane wing above the clouds" className="col-span-2 row-span-3 h-full min-h-[8rem] w-full rounded-3xl rounded-bl-[3rem] shadow-xl" />
            <Photo src={IMG_CITY} alt="Scenic mountain lake destination" className="col-span-2 row-span-2 h-full min-h-[6rem] w-full rounded-3xl shadow-xl" />
          </div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:-left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-navy"><Plane size={20} /></span>
            <span className="text-sm leading-tight">
              <strong className="block text-navy">Flights, Visas &amp; Forex</strong>
              <span className="text-muted">All under one roof</span>
            </span>
          </motion.div>
          <CompassDecor className="absolute -right-4 -top-6 hidden h-24 w-24 opacity-60 sm:block" />
        </motion.div>
      </div>
    </section>
  );
}
