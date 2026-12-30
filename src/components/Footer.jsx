import { WHATSAPP_URL } from "../utils/contact";

export default function Footer({ onNavigate, onOpenCart }) {
  return (
    <footer className="footer" id="about">
      <div>
        <a className="footer-brand" href="/" onClick={(event) => onNavigate(event, "/")}>EZZYOUANY Shop</a>
        <p>Discover products you’ll love, all in one place.</p>
      </div>
      <div className="footer-links">
        <a href="/" onClick={(event) => onNavigate(event, "/")}>Home</a>
        <a href="/#products" onClick={(event) => onNavigate(event, "/#products")}>Products</a>
        <a href="/about" onClick={(event) => onNavigate(event, "/about")}>About</a>
        <a href="/cart" onClick={onOpenCart}>Cart</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="https://fakestoreapi.com/" target="_blank" rel="noreferrer">API source</a>
      </div>
      <small>© {new Date().getFullYear()} EZZYOUANY Shop. Student React workshop project.</small>
    </footer>
  );
}