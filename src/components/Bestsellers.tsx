import { useRef } from "react";
import { PRODUCTS, type Product } from "../data/products";
import { prefersReduced } from "../hooks";
import { IconArrowRight } from "./Icons";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

interface BestsellersProps {
  wish: Set<string>;
  onWish: (id: string) => void;
  onAdd: (p: Product) => void;
}

export default function Bestsellers({ wish, onWish, onAdd }: BestsellersProps) {
  const track = useRef<HTMLDivElement | null>(null);
  const hits = [...PRODUCTS].sort((a, b) => b.rating - a.rating);

  const scroll = (dir: 1 | -1) => {
    track.current?.scrollBy({
      left: dir * 340,
      behavior: prefersReduced() ? "auto" : "smooth",
    });
  };

  return (
    <section id="hits" className="scroll-mt-28 overflow-hidden bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pine">02 · Бестселлеры</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              То, что разбирают<span className="text-pine"> первым</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex gap-2.5">
            <button
              onClick={() => scroll(-1)}
              aria-label="Прокрутить назад"
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition-all hover:border-ink hover:bg-ink hover:text-cream active:scale-90"
            >
              <IconArrowRight className="h-4.5 w-4.5 rotate-180" />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Прокрутить вперёд"
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition-all hover:border-ink hover:bg-ink hover:text-cream active:scale-90"
            >
              <IconArrowRight className="h-4.5 w-4.5" />
            </button>
          </Reveal>
        </div>
      </div>

      <Reveal delay={100}>
        <div
          ref={track}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 lg:px-[max(1.25rem,calc((100vw-1320px)/2+2rem))]"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 3%, black 97%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 3%, black 97%, transparent)",
          }}
        >
          {hits.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              wished={wish.has(p.id)}
              onWish={onWish}
              onAdd={onAdd}
              className="w-[290px] shrink-0 snap-start sm:w-[320px]"
            />
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-6 max-w-[1320px] px-5 lg:px-8">
        <p className="text-[13px] text-ink-soft">
          Рейтинг обновляется по реальным покупкам — офлайн и онлайн. Листайте →
        </p>
      </div>
    </section>
  );
}
