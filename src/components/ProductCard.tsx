import { useEffect, useRef, useState } from "react";
import { fmt, type Product } from "../data/products";
import { IconBag, IconCheck, IconHeart, IconPlus, IconStar } from "./Icons";

const badgeTone = (b: string) => {
  if (b === "Хит") return "bg-pine text-cream";
  if (b === "Новинка") return "bg-blush text-ink";
  return "bg-ink text-cream";
};

interface ProductCardProps {
  p: Product;
  wished: boolean;
  onWish: (id: string) => void;
  onAdd: (p: Product) => void;
  className?: string;
}

export default function ProductCard({ p, wished, onWish, onAdd, className = "" }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    onAdd(p);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article
      className={`group flex flex-col border border-ink/10 bg-cream transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-[0_24px_50px_-28px_rgba(25,28,25,0.45)] ${className}`}
    >
      <div className="relative aspect-square overflow-hidden bg-paper-2">
        <img
          src={p.img}
          alt={`${p.name} — ${p.brand}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />

        {p.badge && (
          <span className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${badgeTone(p.badge)}`}>
            {p.badge}
          </span>
        )}

        <button
          onClick={() => onWish(p.id)}
          aria-label={wished ? "Убрать из избранного" : "В избранное"}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-90 ${
            wished ? "border-blush bg-blush/90 text-ink" : "border-ink/10 bg-cream/90 text-ink hover:border-ink/30"
          }`}
        >
          <IconHeart className="h-4.5 w-4.5" filled={wished} />
        </button>

        {/* шторка «в корзину» */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 max-sm:translate-y-0">
          <button
            onClick={handleAdd}
            className={`flex w-full items-center justify-center gap-2 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-cream transition-colors ${
              added ? "bg-pine" : "bg-ink/95 hover:bg-pine"
            }`}
          >
            {added ? (
              <>
                <IconCheck className="h-4 w-4" /> Добавлено
              </>
            ) : (
              <>
                <IconBag className="h-4 w-4" /> В корзину
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink-soft">{p.brand}</p>
        <h3 className="mt-1.5 text-[14.5px] font-semibold leading-snug">{p.name}</h3>
        <p className="mt-1.5 flex items-center gap-2 text-xs text-ink-soft">
          {p.volume}
          <span className="h-0.5 w-0.5 rounded-full bg-ink/30" />
          <IconStar className="h-3 w-3 text-pine" />
          {p.rating.toLocaleString("ru-RU")}
          <span className="text-ink/40">({p.reviews})</span>
        </p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="font-display text-[17px] font-bold tracking-tight">
            {fmt(p.price)}
            {p.oldPrice && (
              <span className="ml-2 text-[12px] font-medium text-ink-soft line-through">{fmt(p.oldPrice)}</span>
            )}
          </p>
          <button
            onClick={handleAdd}
            aria-label={`Добавить ${p.name} в корзину`}
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 active:scale-90 ${
              added ? "border-pine bg-pine text-cream" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream"
            }`}
          >
            {added ? <IconCheck className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}
