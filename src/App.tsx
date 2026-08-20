import { useCallback, useMemo, useState } from "react";
import Bestsellers from "./components/Bestsellers";
import CartDrawer, { type CartLine } from "./components/CartDrawer";
import Catalog from "./components/Catalog";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { IconCheck } from "./components/Icons";
import Marquee from "./components/Marquee";
import Promo from "./components/Promo";
import Showroom from "./components/Showroom";
import Why from "./components/Why";
import {
  BRANDS,
  PRODUCTS,
  type Category,
  type Product,
} from "./data/products";
import { scrollToId } from "./hooks";

interface Toast {
  id: number;
  msg: string;
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wish, setWish] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const [category, setCategory] = useState<Category | "all">("all");
  const [bumpKey, setBumpKey] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const pushToast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, msg }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (p: Product) => {
      setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
      setBumpKey((k) => k + 1);
      pushToast(`«${p.name}» — в корзине`);
    },
    [pushToast],
  );

  const toggleWish = useCallback(
    (id: string) => {
      setWish((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
          const p = PRODUCTS.find((x) => x.id === id);
          if (p) pushToast(`«${p.name}» — в избранном`);
        }
        return next;
      });
    },
    [pushToast],
  );

  const inc = useCallback((id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }, []);

  const dec = useCallback((id: string) => {
    setCart((c) => {
      const next = { ...c };
      if ((next[id] ?? 0) > 1) next[id] -= 1;
      else delete next[id];
      return next;
    });
  }, []);

  const removeLine = useCallback((id: string) => {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  }, []);

  const lines: CartLine[] = useMemo(
    () =>
      PRODUCTS.filter((p) => cart[p.id]).map((p) => ({
        p,
        qty: cart[p.id],
      })),
    [cart],
  );

  const cartCount = useMemo(() => Object.values(cart).reduce((s, n) => s + n, 0), [cart]);

  const handleWishClick = () => {
    if (wish.size === 0) {
      pushToast("В избранном пока пусто — жмите ♥ на карточках");
      return;
    }
    setFavOnly(true);
    setCategory("all");
    scrollToId("catalog");
  };

  const handleWinterCare = () => {
    setCategory("care");
    setFavOnly(false);
    scrollToId("catalog");
  };

  const handleCategory = (c: Category | "all") => {
    setCategory(c);
    setFavOnly(false);
  };

  return (
    <div className="grain relative min-h-screen">
      <Header
        cartCount={cartCount}
        wishCount={wish.size}
        bumpKey={bumpKey}
        onCartOpen={() => setDrawerOpen(true)}
        onWishClick={handleWishClick}
      />

      <main>
        <Hero onCatalog={() => scrollToId("catalog")} onStores={() => scrollToId("stores")} />
        <Marquee id="brands" items={BRANDS} outline speed={46} />
        <Catalog
          category={category}
          onCategory={handleCategory}
          favOnly={favOnly}
          onFavOnly={setFavOnly}
          wish={wish}
          onWish={toggleWish}
          onAdd={addToCart}
        />
        <Promo onWinterCare={handleWinterCare} />
        <Bestsellers wish={wish} onWish={toggleWish} onAdd={addToCart} />
        <Why />
        <Showroom />
        <Faq />
      </main>

      <Footer onCategory={handleCategory} />

      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lines={lines}
        onInc={inc}
        onDec={dec}
        onRemove={removeLine}
        onCheckout={() => setCart({})}
      />

      {/* тосты */}
      <div className="fixed bottom-5 left-5 z-[70] w-[calc(100%-2.5rem)] max-w-sm space-y-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-in flex items-center gap-3 border border-cream/10 bg-ink px-4 py-3.5 text-cream shadow-[0_18px_40px_-16px_rgba(25,28,25,0.6)]"
            role="status"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-pine">
              <IconCheck className="h-3.5 w-3.5" />
            </span>
            <p className="text-[13px] font-medium leading-snug">{t.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
