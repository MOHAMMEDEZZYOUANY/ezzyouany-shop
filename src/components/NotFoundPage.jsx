import { ArrowLeft } from "lucide-react";

export default function NotFoundPage({ onNavigate }) {
  return (
    <section className="page-container not-found-page">
      <span className="not-found-code">404</span>
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>We can’t find that page.</h1>
      <p>The link may be incorrect, or the page may have moved.</p>
      <a className="primary-link" href="/" onClick={(event) => onNavigate(event, "/")}>
        <ArrowLeft size={16} /> Back to home
      </a>
    </section>
  );
}
