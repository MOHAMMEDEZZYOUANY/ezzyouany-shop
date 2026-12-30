import { Heart, ShieldCheck, Truck } from "lucide-react";

export default function AboutPage({ onNavigate }) {
  return (
    <section className="page-container about-page">
      <div className="about-intro">
        <span className="eyebrow">ABOUT EZZYOUANY SHOP</span>
        <h1>A simpler way to find what you love.</h1>
        <p>
          EZZYOUANY Shop brings everyday essentials together in one easy-to-browse
          collection. Explore, compare, and order with confidence.
        </p>
        <a className="primary-link" href="/#products" onClick={(event) => onNavigate(event, "/#products")}>
          Explore the collection
        </a>
      </div>
      <div className="about-values">
        <article><Heart size={23} /><h2>Curated finds</h2><p>A hand-picked range across categories for your everyday needs.</p></article>
        <article><ShieldCheck size={23} /><h2>Simple checkout</h2><p>Clear order totals and a straightforward checkout experience.</p></article>
        <article><Truck size={23} /><h2>Pay on delivery</h2><p>Choose cash on delivery and pay when your order arrives.</p></article>
      </div>
    </section>
  );
}
