import Reveal from "./Reveal";

interface Props { title: string; subtitle?: string; light?: boolean; center?: boolean; }

export default function SectionHeading({ title, subtitle, light, center = true }: Props) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      <div className={`mt-4 flex gap-1.5 ${center ? "justify-center" : ""}`}>
        <span className="h-1 w-12 rounded-full bg-brand-orange" />
        <span className="h-1 w-3 rounded-full bg-brand-gold" />
      </div>
      {subtitle && <p className={`mt-5 text-base leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{subtitle}</p>}
    </Reveal>
  );
}
