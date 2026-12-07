import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { Categories } from "./components/Categories";
import { Products } from "./components/Products";
import { Quality } from "./components/Quality";
import { CoaSection } from "./components/CoaSection";
import { Stats } from "./components/Stats";
import { Bundle } from "./components/Bundle";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import {
  CartDrawer,
  CoaModal,
  SearchModal,
  SupportModal,
  type CartItem,
} from "./components/InteractiveModals";
import { type ProductItem } from "./data/siteData";

export function App() {
  const [activeNav, setActiveNav] = useState("shop");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [coaOpen, setCoaOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-white flex flex-col items-start min-h-screen w-full">
      <Header
        activeNav={activeNav}
        onNavSelect={setActiveNav}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={totalCount}
      />

      <main className="w-full flex flex-col items-start">
        <Hero onOpenCoaModal={() => setCoaOpen(true)} />
        <TrustBar />
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={(id) =>
            setSelectedCategory((prev) => (prev === id ? null : id))
          }
        />
        <Products
          selectedCategory={selectedCategory}
          onClearCategory={() => setSelectedCategory(null)}
          onAddToCart={handleAddToCart}
          onBuildBundle={() => setCartOpen(true)}
        />
        <Quality onOpenCoaModal={() => setCoaOpen(true)} />
        <CoaSection onOpenCoaModal={() => setCoaOpen(true)} />
        <Stats />
        <Bundle onBuildBundle={() => setCartOpen(true)} />
        <Faq onOpenSupportModal={() => setSupportOpen(true)} />
      </main>

      <Footer />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onAddSuggested={handleAddToCart}
        onClear={() => setCart([])}
      />

      <CoaModal open={coaOpen} onClose={() => setCoaOpen(false)} />
      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </div>
  );
}

export default App;
