import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import CompassDecor from "./CompassDecor";
import Reveal from "./Reveal";
import { waLink } from "../data/site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-20">
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 opacity-10">
        <CompassDecor className="h-full w-full" />
      </motion.div>
      <CompassDecor className="pointer-events-none absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 opacity-10" />
      <Reveal className="container-x relative text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">Your Next Adventure Starts Here!</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/80">
          Whether you're planning your dream vacation, exploring international opportunities or looking for financial assistance, Vasisth is here to help.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#contact" className="btn-primary">Contact Us</motion.a>
          <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href={waLink("Hello Vasisth, I have an enquiry.")}
            target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageCircle size={18} /> WhatsApp Enquiry
          </motion.a>
        </div>
      </Reveal>
    </section>
  );
}
