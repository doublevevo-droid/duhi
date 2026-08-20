import { useState, type CSSProperties } from "react";
import { TICKER } from "../data/products";
import { useScrolled, useLockBody } from "../hooks";
import {
  IconBag,
  IconHeart,
  IconMenu,
  IconSparkle,
  IconX,
} from "./Icons";

const NAV = [
  { id: "catalog", label: "Каталог" },
  { id: "hits", label: "Бестселлеры" },
  { id: "why", label: "Почему мы" },
  { id: "stores", label: "Магазины" },
  { id: "faq", label: "Вопросы" },
];

interface HeaderProps {
  cartCount: number;
  wishCount: number;
  bumpKey: number;
  onCartOpen: () => void;
  onWishClick: () => void;
}

export default function Header({
  cartCount,
  wishCount,
  bumpKey,
  onCartOpen,
  onWishClick,
}: HeaderProps) {
  const scrolled = useScrolled(10);
  const [menuOpen, setMenuOpen] = useState(false);
  useLockBody(menuOpen);

  return (
    <header className="sticky top-0 z-40">
      {/* бегущая строка */}
      <div className="marquee overflow-hidden bg-pine-deep py-2 text-cream/85">
        <div className="marquee-track items-center gap-8 pr-8" style={{ "--speed": "36s" } as CSSProperties}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-8" aria-hidden={copy === 1}>
              {TICKER.map((t) => (
                <span key={t} className="flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.14em]">
                  {t}
                  <IconSparkle className="h-2.5 w-2.5 text-blush" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* основная шапка */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-ink/10 bg-paper/90 shadow-[0_10px_40px_-24px_rgba(25,28,25,0.4)] backdrop-blur-md"
            : "border-b border-transparent bg-paper"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 lg:h-[72px] lg:px-8">
          <a
            href="#top"
            className="group flex items-baseline gap-1.5 font-display text-xl font-bold tracking-tight"
            aria-label="ГРАНИ — на главную"
          >
            ГРАНИ
            <IconSparkle className="h-3.5 w-3.5 translate-y-[-2px] text-pine transition-transform duration-500 group-hover:rotate-180" />
            <span className="ml-2 hidden text-[10px] font-medium uppercase tracking-[0.2em] text-ink-soft sm:block">
              косметика · нск
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-ink/80 lg:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="nav-link transition-colors hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onWishClick}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-all hover:border-ink/40 hover:bg-cream active:scale-90"
              aria-label="Избранное"
            >
              <IconHeart className="h-5 w-5" filled={wishCount > 0} />
              {wishCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blush px-1 text-[10px] font-bold text-ink">
                  {wishCount}
                </span>
              )}
            </button>

            <button
              onClick={onCartOpen}
              className="group relative flex h-11 items-center gap-2.5 rounded-full bg-ink pl-4 pr-5 text-cream transition-colors hover:bg-pine active:scale-95"
              aria-label="Открыть корзину"
            >
              <IconBag className="h-5 w-5" />
              <span key={bumpKey} className="bump text-sm font-bold tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 lg:hidden"
              aria-label="Меню"
            >
              {menuOpen ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* мобильное меню */}
        <div
          className={`grid overflow-hidden border-t border-ink/10 bg-paper transition-[grid-template-rows] duration-400 lg:hidden ${
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-t-0"
          }`}
        >
          <nav className="min-h-0 overflow-hidden">
            <div className="flex flex-col px-5 py-4">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-ink/8 py-3.5 font-display text-lg font-medium last:border-0"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
