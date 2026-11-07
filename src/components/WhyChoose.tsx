import { motion } from "framer-motion";
import { Layers, UserCheck, Route, ThumbsUp } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CompassDecor from "./CompassDecor";

const FEATURES = [
  { icon: Layers, title: "Comprehensive Services", text: "Travel and financial services under one roof." },
  { icon: UserCheck, title: "Personalized Assistance", text: "Solutions based on individual customer requirements." },
  { icon: Route, title: "Convenient Process", text: "Assistance throughout your service journey." },
  { icon: ThumbsUp, title: "Customer-Focused Approach", text: "We prioritize customer convenience and satisfaction." },
];

export default function WhyChoose() {
  return (
    <section id="why-us" className="section-y relative overflow-hidden bg-navy">
      <CompassDecor className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 opacity-10" />
      <div className="container-x relative">
        <SectionHeading light title="Why Choose Vasisth?" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-gold/60">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-dark text-brand-orange ring-2 ring-brand-gold/60">
                <Icon size={26} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
