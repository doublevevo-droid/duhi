import { useMemo, useState } from "react";
import {
  CATEGORIES,
  PRODUCTS,
  type Category,
  type Product,
} from "../data/products";
import {
  IconChevronDown,
  IconHeart,
  IconSearch,
  IconX,
} from "./Icons";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type Sort = "pop" | "rating" | "price-asc" | "price-desc";

const SORTS: { id: Sort; label: string }[] = [
  { id: "pop", label: "Сначала популярные" },
  { id: "rating", label: "По рейтингу" },
  { id: "price-asc", label: "Дешевле" },
  { id: "price-desc", label: "Дороже" },
];

interface CatalogProps {
  category: Category | "all";
  onCategory: (c: Category | "all") => void;
  favOnly: boolean;
  onFavOnly: (v: boolean) => void;
  wish: Set<string>;
  onWish: (id: string) => void;
  onAdd: (p: Product) => void;
}

export default function Catalog({
  category,
  onCategory,
  favOnly,
  onFavOnly,
  wish,
  onWish,
  onAdd,
}: CatalogProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("pop");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (favOnly && !wish.has(p.id)) return false;
      if (q && !`${p.name} ${p.brand} ${p.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return [...list].sort((a, b) => b.reviews - a.reviews);
    }
  }, [category, favOnly, wish, query, sort]);

  const hasFilters = category !== "all" || favOnly || query.trim() !== "";
  const reset = () => {
    onCategory("all");
    onFavOnly(false);
    setQuery("");
  };

  return (
    <section id="catalog" className="scroll-mt-28 py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pine">01 · Каталог</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Полка, собранная<span className="text-pine"> с умом</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="w-full sm:w-auto">
            <label className="relative block">
              <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти средство или бренд…"
                className="w-full rounded-full border border-ink/15 bg-cream py-3 pl-11 pr-10 text-sm outline-none transition-colors placeholder:text-ink/40 focus:border-pine sm:w-72"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft transition-colors hover:text-ink"
                >
                  <IconX className="h-4 w-4" />
                </button>
              )}
            </label>
          </Reveal>
        </div>

        {/* фильтры */}
        <Reveal delay={80} className="mt-9 flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => onCategory(c.id)}
              className={`rounded-full border px-4.5 py-2 text-[13px] font-medium transition-all duration-300 active:scale-95 ${
                category === c.id
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/15 bg-transparent text-ink hover:border-ink/50"
              }`}
            >
              {c.label}
            </button>
          ))}
          <button
            onClick={() => onFavOnly(!favOnly)}
            className={`flex items-center gap-2 rounded-full border px-4.5 py-2 text-[13px] font-medium transition-all duration-300 active:scale-95 ${
              favOnly ? "border-ink bg-ink text-cream" : "border-ink/15 hover:border-ink/50"
            }`}
          >
            <IconHeart className="h-3.5 w-3.5" filled={favOnly} />
            Избранное
          </button>

          <label className="relative ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="cursor-pointer appearance-none rounded-full border border-ink/15 bg-transparent py-2 pl-4 pr-9 text-[13px] font-medium outline-none transition-colors hover:border-ink/50 focus:border-pine"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-soft" />
          </label>
        </Reveal>

        <div className="mt-5 flex items-center gap-4 text-[13px] text-ink-soft">
          <span>
            Найдено: <b className="text-ink">{filtered.length}</b>
          </span>
          {hasFilters && (
            <button onClick={reset} className="nav-link font-medium text-pine">
              Сбросить фильтры
            </button>
          )}
        </div>

        {/* сетка товаров */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 70}>
              <ProductCard
                p={p}
                wished={wish.has(p.id)}
                onWish={onWish}
                onAdd={onAdd}
                className="h-full"
              />
            </Reveal>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full border border-dashed border-ink/25 py-24 text-center">
              <IconSearch className="mx-auto h-10 w-10 text-ink/25" />
              <p className="mt-4 font-display text-xl font-bold">Ничего не нашлось</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
                Попробуйте другой запрос — или загляните в шоурум: там полка шире, чем сайт.
              </p>
              <button
                onClick={reset}
                className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-pine"
              >
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
