import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-x section-y text-center">
      <h1 className="font-display text-4xl font-bold text-navy">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Back to Home</Link>
    </section>
  );
}
