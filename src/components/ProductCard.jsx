import { Star, ShoppingCart } from "lucide-react";
import formatCurrency from "../utils/formatCurrency";

export default function ProductCard({ product, onAddToCart, onNavigate }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="category-tag">{product.category}</span>
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-info">
        <h3 title={product.title}>{product.title}</h3>
        <div className="rating">
          <Star size={16} fill="currentColor" />
          <strong>{product.rating?.rate ?? "N/A"}</strong>
          <span>({product.rating?.count ?? 0} reviews)</span>
        </div>
        <div className="card-bottom">
          <strong className="price">{formatCurrency(product.price)}</strong>
          <div className="card-actions">
            <a
              className="view-button"
              href={`/products/${product.id}`}
              onClick={(event) => onNavigate(event, `/products/${product.id}`)}
            >
              View product
            </a>
            <button className="add-button" onClick={() => onAddToCart(product)} type="button" aria-label={`Add ${product.title} to cart`}>
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}