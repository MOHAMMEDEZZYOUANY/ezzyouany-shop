import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onNavigate }) {
  if (products.length === 0) {
    return <div className="empty-state">No products found. Try another search or category.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}