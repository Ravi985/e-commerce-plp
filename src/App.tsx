import { useState, useCallback } from "react";
import "./App.scss";
import ProductCard from "./components/product-card/ProductCard";
import CartModal from "./components/cart-modal/CartModal";
import Loading from "./components/loading/Loading";
import ErrorMessage from "./components/error-message/ErrorMessage";
import Button from "./components/button/Button";
import { useProducts } from "./hooks/useProducts";
import type { Product } from "./types";
import { API_ENDPOINTS } from "./constants";
import { useCart } from "./contexts/CartContext";

function App() {
  const {
    data: products,
    loading,
    error,
    refetch,
  } = useProducts(API_ENDPOINTS.PRODUCTS);
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    getTotalItems,
    clearCart,
  } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleOpenCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const handleCheckout = useCallback(() => {
    console.log("Proceeding to checkout with items:", cartItems);
    clearCart();
    setIsCartOpen(false);
  }, [cartItems, clearCart]);

  if (loading) {
    return <Loading fullScreen message="Loading products..." />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={refetch} />;
  }

  if (!products || products.length === 0) {
    return (
      <div className="app-empty">
        <p>No products available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Products</h1>
        <div style={{ position: "relative" }}>
          <Button
            variant="icon-only"
            className="app__cart-button"
            onClick={handleOpenCart}
            aria-label={`Open shopping cart with ${getTotalItems()} items`}
            icon={
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            }
          />
          {getTotalItems() > 0 && (
            <span className="app__cart-badge">{getTotalItems()}</span>
          )}
        </div>
      </header>

      <main className="app__main">
        <div className="card-wrapper">
          {products.map((product: Product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;
