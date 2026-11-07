import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";
import { FINANCIAL_SERVICES, TRAVEL_SERVICES, type Service } from "../data/site";

function Category({ title, items }: { title: string; items: Service[] }) {
  return (
    <div>
      <Reveal className="mb-6 flex items-center gap-4">
        <h3 className="font-display text-2xl font-semibold text-navy">{title}</h3>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-orange to-transparent" />
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-y bg-surface">
      <div className="container-x">
        <SectionHeading title="Everything You Need, All in One Place." subtitle="Choose a service and send us an enquiry on WhatsApp. We will get back to you with the details." />
        <div className="space-y-14">
          <Category title="Travel Services" items={TRAVEL_SERVICES} />
          <Category title="Financial & Education Services" items={FINANCIAL_SERVICES} />
        </div>
      </div>
    </section>
  );
}
