import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import formatCurrency from "../utils/formatCurrency";

export default function ProductDetails({ product, onAddToCart, onNavigate }) {
  return (
    <section className="page-container product-details">
      <a className="back-link" href="/#products" onClick={(event) => onNavigate(event, "/#products")}>
        <ArrowLeft size={16} /> Back to products
      </a>
      <div className="details-layout">
        <div className="details-image">
          <span className="category-tag">{product.category}</span>
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <span className="eyebrow">PRODUCT DETAILS</span>
          <h1>{product.title}</h1>
          <div className="rating details-rating">
            <Star size={17} fill="currentColor" />
            <strong>{product.rating?.rate ?? "N/A"}</strong>
            <span>({product.rating?.count ?? 0} reviews)</span>
          </div>
          <strong className="details-price">{formatCurrency(product.price)}</strong>
          <p>{product.description}</p>
          <button className="primary-button" type="button" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={17} /> Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}
