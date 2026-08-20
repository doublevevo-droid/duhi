import { IMAGES } from "../data/products";
import { scrollToId } from "../hooks";
import { IconArrowUpRight, IconGift, IconShield, IconSparkle, IconTruck } from "./Icons";
import Reveal from "./Reveal";

const REASONS = [
  {
    n: "01",
    icon: IconShield,
    title: "Только оригинал",
    text: "Прямые контракты с брендами и официальными дистрибьюторами. Каждая партия — с декларациями и маркировкой «Честный знак». Документы покажем по запросу.",
  },
  {
    n: "02",
    icon: IconTruck,
    title: "Доставка за 90 минут",
    text: "Своя курьерская служба по Новосибирску. В Академгородок и Кольцово — в день заказа. Курьеры знают город лучше навигатора, потому что живут здесь.",
  },
  {
    n: "03",
    icon: IconSparkle,
    title: "Консультанты-косметологи",
    text: "Собираем уход по типу кожи, а не по акции. Бесплатная консультация в шоуруме или онлайн — расскажите о коже, остальное берём на себя.",
  },
  {
    n: "04",
    icon: IconGift,
    title: "Кэшбек 5 % и клуб",
    text: "«Грани.Клуб»: баллы с каждой покупки, подарок в день рождения, закрытые распродажи и ранний доступ к новинкам каждую среду.",
  },
];

export default function Why() {
  return (
    <section id="why" className="scroll-mt-28 bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* липкая колонка */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pine">03 · Почему «Грани»</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.7rem]">
              Не магазин, а сосед, который разбирается в косметике
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Мы открылись в 2019-м на Красном проспекте с одной полкой и принципом:
              продавать только то, чем пользуемся сами. Полка выросла до 4 800 средств —
              принцип не изменился.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-9">
            <figure className="relative max-w-sm border border-ink/10 bg-cream p-3">
              <div className="overflow-hidden">
                <img
                  src={IMAGES.gift}
                  alt="Мини-версия крема Cera Barrier"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <span className="absolute -top-3 right-5 bg-pine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
                в подарок
              </span>
              <figcaption className="px-2 pb-1.5 pt-3 text-[13px] text-ink-soft">
                Мини-версия <b className="text-ink">Cera Barrier</b> — к каждому заказу от 3 000 ₽
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={280} className="mt-8">
            <button
              onClick={() => scrollToId("stores")}
              className="nav-link inline-flex items-center gap-2 text-[15px] font-medium text-ink transition-colors hover:text-pine"
            >
              Заглянуть в шоурум <IconArrowUpRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        {/* список причин */}
        <div className="border-t border-ink/10">
          {REASONS.map((r, i) => (
            <Reveal key={r.n} delay={i * 90}>
              <article className="group grid grid-cols-[64px_1fr] gap-5 border-b border-ink/10 py-9 transition-colors sm:grid-cols-[88px_1fr]">
                <p className="font-display text-2xl font-bold text-pine/40 transition-colors duration-500 group-hover:text-pine sm:text-3xl">
                  {r.n}
                </p>
                <div>
                  <h3 className="flex items-center gap-3 font-display text-lg font-bold sm:text-xl">
                    <r.icon className="h-5 w-5 shrink-0 text-pine" />
                    {r.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">{r.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
