import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, RefreshCw, ShoppingBag } from "lucide-react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";
import AboutPage from "./components/AboutPage";
import NotFoundPage from "./components/NotFoundPage";
import WhatsAppLink from "./components/WhatsAppLink";
import WebThreads from "./components/WebThreads";
import Loader from "./components/Loader";
import Footer from "./components/Footer";
import { getCategories, getProducts } from "./services/productService";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [location, setLocation] = useState(() => `${window.location.pathname}${window.location.hash}`);

  async function loadCatalog() {
    try {
      setLoading(true);
      setError("");
      const [productsData, categoriesData] = await Promise.all([
        getProducts(),
        getCategories()
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCatalog();
  }, []);

  useEffect(() => {
    function syncLocation() {
      setLocation(`${window.location.pathname}${window.location.hash}`);
    }
    window.addEventListener("popstate", syncLocation);
    return () => window.removeEventListener("popstate", syncLocation);
  }, []);

  useEffect(() => {
    const hash = location.split("#")[1];
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  function navigate(path) {
    window.history.pushState({}, "", path);
    setLocation(`${window.location.pathname}${window.location.hash}`);
    setCartOpen(false);
  }

  function handleNavigation(event, path) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(path);
  }

  function handleOpenCart(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setCartOpen(true);
  }

  function addToCart(product) {
    setCartItems((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) => item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  function updateCartQuantity(productId, quantity) {
    if (quantity < 1) {
      setCartItems((items) => items.filter((item) => item.product.id !== productId));
      return;
    }
    setCartItems((items) => items.map((item) => item.product.id === productId
      ? { ...item, quantity }
      : item));
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === "asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
    return result;
  }, [products, search, category, sort]);

  const pathname = location.split("#")[0];
  const productMatch = pathname.match(/^\/products\/(\d+)$/);
  const selectedProduct = productMatch
    ? products.find((product) => product.id === Number(productMatch[1]))
    : null;

  let page;
  if (pathname === "/") {
    page = (
      <>
        <section className="hero">
          <WebThreads
            className="hero-webthreads"
            colors={["#4688BD", "#83D7EA"]}
            coreColor="#304B8E"
            backgroundColor="transparent"
            lightMode
            threadCount={6}
            speed={0.14}
            spread={0.18}
            brightness={0.7}
            opacity={0.55}
            thickness={1.2}
            shimmer
            fade={0.12}
            mouseInteraction
            pulseOnClick
            dpr={1.5}
          />
          <div className="hero-content">
            <span className="eyebrow"><ShoppingBag size={15} /> YOUR EVERYDAY MARKETPLACE</span>
            <h1>Shop smart.<br /><span>Live better.</span></h1>
            <p>Explore a hand-picked catalog of products for every part of your life.</p>
            <a href="/#products" className="hero-button" onClick={(event) => handleNavigation(event, "/#products")}>
              Explore products <span>→</span>
            </a>
          </div>
        </section>

        <section className="catalog section-container" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE COLLECTION</span>
              <h2>Our Products</h2>
              <p>Find something you’ll love.</p>
            </div>
            {!loading && !error && <span className="result-count">{filteredProducts.length} products found</span>}
          </div>

          <div className="toolbar">
            <SearchBar value={search} onChange={setSearch} />
            <CategoryFilter categories={categories} value={category} onChange={setCategory} />
            <label className="sort-control">
              <ArrowDownUp size={17} />
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                <option value="default">Sort: Featured</option>
                <option value="asc">Price: Low to high</option>
                <option value="desc">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          {loading && <Loader />}
          {!loading && error && (
            <div className="error-state">
              <p>{error}</p>
              <button className="retry-button" onClick={loadCatalog} type="button">
                <RefreshCw size={16} /> Try again
              </button>
            </div>
          )}
          {!loading && !error && (
            <ProductList
              products={filteredProducts}
              onAddToCart={addToCart}
              onNavigate={handleNavigation}
            />
          )}
        </section>
      </>
    );
  } else if (pathname === "/cart") {
    page = (
      <CartPage
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onNavigate={handleNavigation}
      />
    );
  } else if (pathname === "/about") {
    page = <AboutPage onNavigate={handleNavigation} />;
  } else if (productMatch) {
    if (loading) {
      page = <Loader />;
    } else if (error) {
      page = (
        <div className="error-state page-container">
          <p>{error}</p>
          <button className="retry-button" onClick={loadCatalog} type="button">
            <RefreshCw size={16} /> Try again
          </button>
        </div>
      );
    } else {
      page = selectedProduct
        ? <ProductDetails product={selectedProduct} onAddToCart={addToCart} onNavigate={handleNavigation} />
        : <NotFoundPage onNavigate={handleNavigation} />;
    }
  } else {
    page = <NotFoundPage onNavigate={handleNavigation} />;
  }

  return (
    <div id="home">
      <Navbar cartCount={cartCount} onNavigate={handleNavigation} onOpenCart={handleOpenCart} />
      <main>{page}</main>
      <Footer onNavigate={handleNavigation} onOpenCart={handleOpenCart} />
      <WhatsAppLink />
      {cartOpen && (
        <CartPage
          items={cartItems}
          isDrawer
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={updateCartQuantity}
          onNavigate={handleNavigation}
        />
      )}
    </div>
  );
}
