import { ShoppingBag, ShoppingCart } from "lucide-react";

export default function Navbar({ cartCount, onNavigate, onOpenCart }) {
  return (
    <header className="navbar">
      <a className="brand" href="/" aria-label="EZZYOUANY Shop home" onClick={(event) => onNavigate(event, "/")}>
        <span className="brand-icon"><ShoppingBag size={23} /></span>
        EZZYOUANY<span> Shop</span>
      </a>
      <nav>
        <a href="/" onClick={(event) => onNavigate(event, "/")}>Home</a>
        <a href="/#products" onClick={(event) => onNavigate(event, "/#products")}>Products</a>
        <a href="/about" onClick={(event) => onNavigate(event, "/about")}>About</a>
      </nav>
      <a className="cart" href="/cart" onClick={onOpenCart} aria-label={`View cart, ${cartCount} items`}>
        <ShoppingCart size={21} />
        <span>{cartCount}</span>
      </a>
    </header>
  );
}