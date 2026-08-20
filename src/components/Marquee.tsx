import type { CSSProperties } from "react";
import { IconSparkle } from "./Icons";

interface MarqueeProps {
  items: string[];
  dark?: boolean;
  outline?: boolean;
  speed?: number;
  id?: string;
  className?: string;
}

/** Бегущая строка с чередованием залитых и контурных слов. */
export default function Marquee({
  items,
  dark = false,
  outline = false,
  speed = 40,
  id,
  className = "",
}: MarqueeProps) {
  return (
    <section
      id={id}
      className={`marquee scroll-mt-24 overflow-hidden border-y ${
        dark ? "border-cream/10 bg-pine-deep py-6 text-cream" : "border-ink/10 bg-cream py-6 text-ink"
      } ${className}`}
    >
      <div
        className="marquee-track items-center gap-10 pr-10"
        style={{ "--speed": `${speed}s` } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-10" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <span key={item} className="flex items-center gap-10">
                <span
                  className={`whitespace-nowrap font-display text-2xl font-bold uppercase tracking-tight lg:text-[1.9rem] ${
                    outline && i % 2 === 1 ? "text-outline" : ""
                  }`}
                >
                  {item}
                </span>
                <IconSparkle className={`h-4 w-4 shrink-0 ${dark ? "text-blush" : "text-pine"}`} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
