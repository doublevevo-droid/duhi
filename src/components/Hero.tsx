import type { CSSProperties } from "react";
import { IMAGES } from "../data/products";
import { useCountUp } from "../hooks";
import { IconArrowDown, IconArrowRight, IconSparkle, IconStar } from "./Icons";
import Reveal from "./Reveal";

function Stat({
  target,
  suffix,
  label,
  decimals = 0,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  decimals?: number;
  delay: number;
}) {
  const { ref, text } = useCountUp(target, decimals);
  return (
    <Reveal delay={delay} className="px-1 py-6 sm:px-6">
      <p className="font-display text-2xl font-bold leading-none sm:text-3xl lg:text-[2.6rem]">
        <span ref={ref}>{text}</span>
        <span className="text-pine">{suffix}</span>
      </p>
      <p className="mt-2 text-[13px] leading-snug text-ink-soft">{label}</p>
    </Reveal>
  );
}

interface HeroProps {
  onCatalog: () => void;
  onStores: () => void;
}

export default function Hero({ onCatalog, onStores }: HeroProps) {
  const lines: { text: string; delay: number }[] = [
    { text: "Косметика,", delay: 120 },
    { text: "проверенная", delay: 260 },
    { text: "Сибирью", delay: 400 },
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* призрачный минус */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-6 z-0 hidden select-none font-display text-[11rem] font-black leading-none text-ink/[0.045] md:block lg:text-[15rem]"
      >
        −30°
      </span>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 pb-10 pt-10 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          {/* текст */}
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-pine">
                <IconSparkle className="h-3 w-3" />
                магазин косметики · Новосибирск
              </p>
            </Reveal>

            <h1 className="mt-6 font-display text-[clamp(2.6rem,7.2vw,5.6rem)] font-bold leading-[1.02] tracking-tight">
              {lines.map((l) => (
                <span key={l.text} className="line-mask">
                  <span style={{ "--d": `${l.delay}ms` } as CSSProperties}>{l.text}</span>
                </span>
              ))}
            </h1>

            <Reveal delay={450} className="mt-7 max-w-md">
              <p className="text-[15px] leading-relaxed text-ink-soft lg:text-base">
                Уход, макияж и парфюм, которые не сдаются в −30&nbsp;°C.
                120+ брендов, честные составы и доставка по Новосибирску
                за 90 минут — или заберёте сами в шоуруме на Красном проспекте.
              </p>
            </Reveal>

            <Reveal delay={560} className="mt-9 flex flex-wrap items-center gap-6">
              <button
                onClick={onCatalog}
                className="group inline-flex items-center gap-4 rounded-full bg-ink py-3.5 pl-7 pr-3.5 text-[15px] font-semibold text-cream transition-all duration-300 hover:bg-pine active:scale-95"
              >
                В каталог
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/15 transition-transform duration-300 group-hover:translate-x-1">
                  <IconArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                onClick={onStores}
                className="nav-link text-[15px] font-medium text-ink transition-colors hover:text-pine"
              >
                Адреса магазинов
              </button>
            </Reveal>

            <Reveal delay={650} className="mt-8 flex items-center gap-2.5 text-[13px] text-ink-soft">
              <span className="flex text-pine">
                {[...Array(5)].map((_, i) => (
                  <IconStar key={i} className="h-3.5 w-3.5" />
                ))}
              </span>
              4,9 — 2 400+ отзывов на 2ГИС и Флампе
            </Reveal>
          </div>

          {/* фото */}
          <Reveal delay={200} className="relative lg:col-span-5">
            <div className="kenburns relative ml-6 aspect-[4/5] border border-ink/10 bg-paper-2">
              <img
                src={IMAGES.hero}
                alt="Полка с уходовой косметикой в магазине «Грани»"
                className="h-full w-full object-cover"
              />
            </div>

            {/* живой чип наличия */}
            <div className="absolute right-2 top-6 flex items-center gap-2.5 border border-ink/10 bg-cream/90 px-3.5 py-2.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-pine opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pine" />
              </span>
              <span className="text-xs font-semibold">4 800+ средств в наличии</span>
            </div>

            {/* вращающийся штамп */}
            <div className="absolute -bottom-10 -left-4 grid h-32 w-32 place-items-center rounded-full border border-ink/10 bg-paper shadow-[0_18px_50px_-20px_rgba(25,28,25,0.35)] sm:-left-10 sm:h-36 sm:w-36">
              <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="grani-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                </defs>
                <text className="fill-ink font-sans text-[8.4px] font-semibold uppercase" style={{ letterSpacing: "1.7px" }}>
                  <textPath href="#grani-circle">
                    магазин косметики · новосибирск · с 2019 года ·
                  </textPath>
                </text>
              </svg>
              <IconSparkle className="h-6 w-6 text-pine" />
            </div>
          </Reveal>
        </div>

        {/* счётчики */}
        <div className="mt-20 grid grid-cols-2 divide-x divide-ink/10 border-y border-ink/10 lg:mt-24 lg:grid-cols-4">
          <Stat target={120} suffix="+" label="брендов на полке" delay={0} />
          <Stat target={4800} suffix="+" label="средств в наличии" delay={90} />
          <Stat target={90} suffix=" мин" label="доставка по городу" delay={180} />
          <Stat target={4.9} suffix="★" label="рейтинг покупателей" decimals={1} delay={270} />
        </div>
      </div>

      {/* якорь-скролл */}
      <div className="mx-auto hidden max-w-[1320px] px-8 pb-8 lg:block">
        <a href="#brands" className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-pine">
          листайте <IconArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" />
        </a>
      </div>
    </section>
  );
}
