import { Plane, Banknote, HeartHandshake, Smile } from "lucide-react";
import Reveal from "./Reveal";

const ITEMS = [
  { icon: Plane, label: "Travel & Holiday Solutions" },
  { icon: Banknote, label: "Global Financial Assistance" },
  { icon: HeartHandshake, label: "Personalized Support" },
  { icon: Smile, label: "Convenient Services" },
];

export default function Highlights() {
  return (
    <section className="relative z-10 border-b border-slate-200 bg-white">
      <Reveal className="container-x grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-3 px-3 text-center sm:flex-row sm:text-left lg:justify-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface text-navy ring-2 ring-brand-orange/70">
              <Icon size={22} />
            </span>
            <span className="text-sm font-semibold text-navy sm:text-base">{label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
