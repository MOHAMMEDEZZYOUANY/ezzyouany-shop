import { useEffect, useState } from "react";
import { ArrowLeft, MessageCircle, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import formatCurrency from "../utils/formatCurrency";
import { WHATSAPP_URL } from "../utils/contact";

export default function CartPage({ items, onUpdateQuantity, onNavigate, isDrawer = false, onClose }) {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  useEffect(() => {
    if (!isDrawer) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawer, onClose]);

  function placeOrder(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Salam EZZYOUANY Shop, I would like to place this order:",
      "",
      ...items.map(({ product, quantity }) => `- ${product.title} x${quantity}: ${formatCurrency(product.price * quantity)}`),
      "",
      `Total: ${formatCurrency(subtotal)}`,
      "Delivery/payment: Cash on delivery (COD)",
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Address: ${formData.get("address")}`
    ].join("\n");
    window.location.assign(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`);
  }

  const content = (
    <>
        {!isDrawer && (
          <a className="back-link" href="/#products" onClick={(event) => onNavigate(event, "/#products")}>
            <ArrowLeft size={16} /> Continue shopping
          </a>
        )}
        <div className="page-heading">
          <span className="eyebrow">YOUR ORDER</span>
          <h1>Your shopping cart</h1>
          <p>{items.length ? `${items.length} product types in your cart` : "Review your items before checkout."}</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingCart size={34} />
            <h2>Your cart is empty</h2>
            <p>Find something you love and add it to your cart.</p>
            <a className="primary-link" href="/#products" onClick={(event) => onNavigate(event, "/#products")}>Browse products</a>
          </div>
        ) : (
          <div className={`cart-layout${isDrawer ? " drawer-cart-layout" : ""}`}>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <img src={product.image} alt={product.title} />
                  <div className="cart-item-details">
                    <a
                      href={`/products/${product.id}`}
                      onClick={(event) => onNavigate(event, `/products/${product.id}`)}
                      className="cart-item-title"
                    >
                      {product.title}
                    </a>
                    <span className="cart-item-price">{formatCurrency(product.price)}</span>
                    <div className="quantity-control" aria-label={`Quantity for ${product.title}`}>
                      <button type="button" aria-label="Decrease quantity" onClick={() => onUpdateQuantity(product.id, quantity - 1)}>
                        <Minus size={14} />
                      </button>
                      <span>{quantity}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => onUpdateQuantity(product.id, quantity + 1)}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    <strong>{formatCurrency(product.price * quantity)}</strong>
                    <button className="remove-item" type="button" onClick={() => onUpdateQuantity(product.id, 0)} aria-label={`Remove ${product.title}`}>
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <form className="checkout-card" onSubmit={placeOrder}>
              <h2>Delivery details</h2>
              <label>
                Full name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label>
                Delivery address
                <textarea name="address" autoComplete="street-address" rows="3" required />
              </label>
              <fieldset className="payment-choice">
                <legend>Delivery and payment</legend>
                <label>
                  <input type="radio" name="payment" value="cod" defaultChecked />
                  <span><strong>Cash on delivery (COD)</strong><small>Pay in cash when your order arrives.</small></span>
                </label>
              </fieldset>
              <div className="order-total"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
              <div className="order-total"><span>Delivery</span><strong>Free</strong></div>
              <div className="order-total grand-total"><span>Total</span><strong>{formatCurrency(subtotal)}</strong></div>
              <button className="primary-button place-order-button" type="submit">
                <MessageCircle size={17} /> Send order on WhatsApp
              </button>
            </form>
          </div>
        )}
    </>
  );

  if (!isDrawer) return <section className="page-container">{content}</section>;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <section
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer-header">
          <span id="cart-drawer-title">Your cart</span>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>
        <div className="cart-drawer-content">{content}</div>
      </section>
    </div>
  );
}
