import { useState, type ChangeEvent, type FormEvent } from "react";
import { Send } from "lucide-react";

interface Values { name: string; phone: string; email: string; message: string }
type Errors = Partial<Record<keyof Values, string>>;
const EMPTY: Values = { name: "", phone: "", email: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid 10-digit mobile number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  return e;
}

const field = "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30";

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setSent(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // Frontend demo: connect a backend or form service (Formspree, EmailJS, etc.) here.
      setSent(true);
      setValues(EMPTY);
    }
  };

  const err = (k: keyof Values) => errors[k] && <p className="mt-1 text-xs text-red-600" role="alert">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
      <h3 className="font-display text-2xl font-semibold text-navy">Send an Enquiry</h3>
      <p className="mt-2 rounded-lg bg-brand-gold/20 px-3 py-2 text-xs text-navy">
        Demo form: this is a frontend demo until it is connected to a backend or form submission service. For a quick reply, use WhatsApp.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">Full name</label>
          <input id="name" name="name" value={values.name} onChange={onChange} className={field} placeholder="Your name" />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">Mobile number</label>
          <input id="phone" name="phone" inputMode="tel" value={values.phone} onChange={onChange} className={field} placeholder="10-digit number" />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">Email (optional)</label>
          <input id="email" name="email" type="email" value={values.email} onChange={onChange} className={field} placeholder="you@example.com" />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">How can we help?</label>
          <textarea id="message" name="message" rows={4} value={values.message} onChange={onChange} className={field} placeholder="Tell us about your trip or service requirement" />
          {err("message")}
        </div>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto"><Send size={16} /> Send Enquiry</button>
      {sent && <p className="mt-4 text-sm font-medium text-navy" role="status">Thanks! Your details passed validation. (Demo only: nothing was sent.)</p>}
    </form>
  );
}
