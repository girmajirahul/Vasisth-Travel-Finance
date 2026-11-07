import { motion } from "framer-motion";
// import { MessageCircle } from "lucide-react";
import type { Service } from "../data/site";
// import { waLink } from "../data/site";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { icon: Icon, title, description } = service;
  // const message = `Hello Vasisth, I would like to enquire about "${title}". Please share more details.`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition-shadow hover:shadow-lift"
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gold transition-transform duration-300 group-hover:scale-x-100" />
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface text-brand-orange transition group-hover:bg-navy group-hover:text-brand-gold">
        <Icon size={28} />
      </span>
      <h4 className="mt-5 text-lg font-semibold text-navy">{title}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      {/* <motion.a whileTap={{ scale: 0.97 }} href={waLink(message)} target="_blank" rel="noopener noreferrer"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-orange px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-brand-orange">
        <MessageCircle size={16} /> Enquire Now
      </motion.a> */}
    </motion.article>
  );
}
