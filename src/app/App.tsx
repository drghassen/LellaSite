import { useMemo, useState } from "react";
import { PromoBanner } from "./components/PromoBanner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CategoriesSection } from "./components/CategoriesSection";
import { ProductsSection } from "./components/ProductsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";
import { ShopProduct, CartItem } from "./types/shop";
import { CheckoutModal } from "./components/CheckoutModal";
import { AllProductsModal } from "./components/AllProductsModal";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAllProductsOpen, setIsAllProductsOpen] = useState(false);

  const addToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const toggleFavorite = (product: ShopProduct) => {
    setFavoriteIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const increaseQty = (productId: number) => {
    setCartItems((prev) => prev.map((item) => item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decreaseQty = (productId: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  return (
    <div className="min-h-screen bg-background">
      <PromoBanner />
      <Navbar
        cartCount={cartCount}
        favoriteCount={favoriteIds.length}
        onOpenCart={() => setIsCheckoutOpen(true)}
        onOpenAllProducts={() => setIsAllProductsOpen(true)}
        onAddToCart={addToCart}
        onToggleFavorite={toggleFavorite}
        favoriteIds={favoriteIds}
      />
      <main className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(127,0,255,0.10),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.10),transparent_35%)]" />
        <Hero />
        <FeaturesSection />
        <CategoriesSection
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
          favoriteIds={favoriteIds}
        />
        <ProductsSection
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
          favoriteIds={favoriteIds}
          onOpenAllProducts={() => setIsAllProductsOpen(true)}
        />
        <TestimonialsSection />
      </main>
      <Footer />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      <AllProductsModal isOpen={isAllProductsOpen} onClose={() => setIsAllProductsOpen(false)} />
    </div>
  );
}
