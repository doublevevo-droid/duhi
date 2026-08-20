import type { CSSProperties } from "react";
import { IMAGES } from "../data/products";
import { IconArrowRight, IconSnow, IconSparkle } from "./Icons";
import Reveal from "./Reveal";

const PROMO_TICKER = [
  "Зимний уход со скидкой до 25 %",
  "Pro-консультация косметолога в подарок",
  "Сертификаты от 1 000 ₽",
  "Мини-версия крема к заказу от 3 000 ₽",
];

interface PromoProps {
  onWinterCare: () => void;
}

export default function Promo({ onWinterCare }: PromoProps) {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-cream">
      {/* бегущая строка подборки */}
      <div className="marquee overflow-hidden border-b border-cream/10 py-4">
        <div className="marquee-track items-center gap-10 pr-10" style={{ "--speed": "30s" } as CSSProperties}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-10" aria-hidden={copy === 1}>
              {PROMO_TICKER.map((t) => (
                <span key={t} className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.14em] text-cream/80">
                  {t}
                  <IconSparkle className="h-3 w-3 text-blush" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <IconSnow className="pointer-events-none absolute -left-10 top-16 h-40 w-40 text-cream/[0.05] motion-safe:animate-[spin_40s_linear_infinite]" />
      <IconSnow className="pointer-events-none absolute -bottom-14 right-[42%] h-52 w-52 text-cream/[0.04] motion-safe:animate-[spin_60s_linear_infinite_reverse]" />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <Reveal>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-blush">
              <IconSnow className="h-3.5 w-3.5" />
              сезонная подборка
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-tight">
              Кожа в курсе,
              <br />
              что зима близко<span className="text-blush">.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/70">
              Собрать зимнюю косметичку проще, чем переждать метель в пробке на Большевистской.
              Церамиды, плотные бальзамы и SPF — в одной подборке, проверенной на себе
              нашими консультантами.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-7 flex flex-wrap gap-2.5">
            {["Церамиды", "SPF зимой", "Липидные бальзамы", "SOS-патчи"].map((tag) => (
              <span key={tag} className="rounded-full border border-cream/25 px-4 py-1.5 text-[12px] font-medium text-cream/85 transition-colors hover:border-blush hover:text-blush">
                {tag}
              </span>
            ))}
          </Reveal>
          <Reveal delay={280} className="mt-9">
            <button
              onClick={onWinterCare}
              className="group inline-flex items-center gap-4 rounded-full bg-cream py-3.5 pl-7 pr-3.5 text-[15px] font-semibold text-ink transition-all duration-300 hover:bg-blush active:scale-95"
            >
              Смотреть зимний уход
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/10 transition-transform duration-300 group-hover:translate-x-1">
                <IconArrowRight className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative">
          <div className="kenburns relative aspect-[4/5] max-h-[560px] border border-cream/15 lg:ml-auto">
            <img
              src={IMAGES.gift}
              alt="Зимний крем с церамидами из подборки «Грани»"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 border border-cream/15 bg-pine-deep/90 px-4 py-3 backdrop-blur-sm">
            <IconSnow className="h-5 w-5 text-blush" />
            <div>
              <p className="text-sm font-semibold leading-none">Подборка из 40+ средств</p>
              <p className="mt-1 text-xs text-cream/60">обновляется каждую среду</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
