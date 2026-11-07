import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const POINTS = ["Family vacations & holiday packages", "International flight bookings", "Education abroad support", "Financial assistance & remittances"];

export default function About() {
  const [failed, setFailed] = useState(false);
  return (
    <section id="about" className="section-y bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border-2 border-brand-orange" aria-hidden="true" />
          {failed ? (
            <div className="relative h-80 w-full rounded-[2rem] bg-gradient-to-br from-navy to-navy-light sm:h-[26rem]" />
          ) : (
            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80"
              alt="Travellers planning a journey" loading="lazy" onError={() => setFailed(true)}
              className="relative h-80 w-full rounded-[2rem] object-cover shadow-card sm:h-[26rem]" />
          )}
          <span className="absolute -bottom-3 -right-3 h-16 w-16 rounded-full bg-brand-gold/90" aria-hidden="true" />
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Your Trusted Partner for Travel &amp; Financial Solutions.
          </h2>
          <div className="mt-4 flex gap-1.5"><span className="h-1 w-12 rounded-full bg-brand-orange" /><span className="h-1 w-3 rounded-full bg-brand-gold" /></div>
          <p className="mt-6 leading-relaxed text-muted">
            Vasisth Travel &amp; Financial Services is committed to making travel planning and financial services simpler and more accessible.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Whether you are planning a family vacation, booking international flights, pursuing education abroad, or exploring financial assistance, we aim to provide convenient solutions and personalized support.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm font-medium text-ink">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" /> {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
