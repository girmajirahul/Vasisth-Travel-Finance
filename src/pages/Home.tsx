import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import About from "../components/About";
import Services from "../components/Services";
import WhyChoose from "../components/WhyChoose";
import CTA from "../components/CTA";
import Contact from "../components/Contact";

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Services />
      <WhyChoose />
      <CTA />
      <Contact />
    </>
  );
}
