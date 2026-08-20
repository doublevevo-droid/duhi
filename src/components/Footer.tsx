import { useState, type FormEvent } from "react";
import { CATEGORIES, type Category } from "../data/products";
import { scrollToId } from "../hooks";
import {
  IconArrowRight,
  IconCheck,
  IconSparkle,
  IconTelegram,
  IconVk,
  IconWhatsapp,
} from "./Icons";

const BUYERS = [
  { label: "Доставка и оплата", id: "stores" },
  { label: "Возврат и обмен", id: "faq" },
  { label: "Программа «Грани.Клуб»", id: "why" },
  { label: "Частые вопросы", id: "faq" },
];

interface FooterProps {
  onCategory: (c: Category | "all") => void;
}

export default function Footer({ onCategory }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("ok");
    } else {
      setStatus("err");
    }
  };

  const goCategory = (c: Category | "all") => {
    onCategory(c);
    scrollToId("catalog");
  };

  return (
    <footer className="bg-pine-deep text-cream">
      {/* рассылка */}
      <div className="border-b border-cream/10">
        <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-5 py-14 lg:grid-cols-2 lg:px-8">
          <div>
            <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl">
              Новинки — раньше,<span className="text-blush"> чем на полке</span>
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/60">
              Раз в неделю — короткое письмо: что приехало, что заканчивается и один
              честный совет по уходу. Без спама, отписка в один клик.
            </p>
          </div>
          {status === "ok" ? (
            <p className="flex items-center gap-3 text-[15px] font-medium text-sage">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-sage/20">
                <IconCheck className="h-4 w-4" />
              </span>
              Готово! Первое письмо придёт в среду — как раз с новинками.
            </p>
          ) : (
            <form onSubmit={subscribe} className="w-full">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus("idle");
                  }}
                  placeholder="ваша@почта.ру"
                  className={`min-w-0 flex-1 border-b bg-transparent py-3.5 text-[15px] outline-none transition-colors placeholder:text-cream/35 ${
                    status === "err" ? "border-blush" : "border-cream/25 focus:border-cream"
                  }`}
                />
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-3 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-blush active:scale-95"
                >
                  Подписаться
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              {status === "err" && (
                <p className="mt-2 text-xs text-blush">Похоже, в адресе опечатка — проверьте и попробуйте ещё раз.</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* колонки */}
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <p className="flex items-baseline gap-1.5 font-display text-3xl font-bold tracking-tight">
            ГРАНИ <IconSparkle className="h-4 w-4 translate-y-[-4px] text-blush" />
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            Магазин косметики в Новосибирске с 2019 года. Уход, макияж и парфюм,
            которые выдерживают сибирскую зиму.
          </p>
          <div className="mt-6 flex gap-2.5">
            {[
              { icon: IconTelegram, label: "Telegram", href: "https://t.me/" },
              { icon: IconVk, label: "ВКонтакте", href: "https://vk.com/" },
              { icon: IconWhatsapp, label: "WhatsApp", href: "https://wa.me/73832104490" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 transition-all duration-300 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <nav>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">Каталог</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <button onClick={() => goCategory(c.id)} className="nav-link text-cream/80 transition-colors hover:text-cream">
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">Покупателям</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {BUYERS.map((b) => (
              <li key={b.label}>
                <a href={`#${b.id}`} className="nav-link text-cream/80 transition-colors hover:text-cream">
                  {b.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">Контакты</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            <li>
              <a href="tel:+73832104490" className="nav-link transition-colors hover:text-cream">
                +7 (383) 210-44-90
              </a>
            </li>
            <li>
              <a href="mailto:hello@grani.shop" className="nav-link transition-colors hover:text-cream">
                hello@grani.shop
              </a>
            </li>
            <li className="text-cream/60">Красный проспект, 99 · Центр</li>
            <li className="text-cream/60">Морской проспект, 24 · Академгородок</li>
            <li className="text-cream/60">Ежедневно 10:00 — 21:00</li>
          </ul>
        </div>
      </div>

      {/* нижняя полоса */}
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-5 py-6 text-[12px] text-cream/45 sm:flex-row lg:px-8">
          <p>© 2026 «Грани» — магазин косметики · Новосибирск · сделано в Сибири ✦</p>
          <div className="flex gap-2">
            {["СБП", "МИР", "VISA", "ДОЛЯМИ"].map((p) => (
              <span key={p} className="rounded-full border border-cream/15 px-3 py-1 text-[10px] font-bold tracking-[0.08em]">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
