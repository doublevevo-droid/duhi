import { useEffect, useState } from "react";
import { fmt, type Product } from "../data/products";
import { scrollToId, useLockBody } from "../hooks";
import {
  IconArrowRight,
  IconBag,
  IconCheck,
  IconMinus,
  IconPlus,
  IconX,
} from "./Icons";

export interface CartLine {
  p: Product;
  qty: number;
}

const FREE_FROM = 2000;
const DELIVERY = 290;

const plural = (n: number, forms: [string, string, string]) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
  return forms[2];
};

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  open,
  onClose,
  lines,
  onInc,
  onDec,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<"idle" | "ok" | "err">("idle");
  const [shake, setShake] = useState(0);
  const [step, setStep] = useState<"cart" | "done">("cart");
  const [orderId, setOrderId] = useState("");

  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === "done") {
      const t = window.setTimeout(() => setStep("cart"), 500);
      return () => window.clearTimeout(t);
    }
  }, [open, step]);

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const discount = promo === "ok" ? Math.round(subtotal * 0.1) : 0;
  const delivery = lines.length === 0 || subtotal >= FREE_FROM ? 0 : DELIVERY;
  const total = subtotal - discount + delivery;
  const remaining = FREE_FROM - subtotal;
  const progress = Math.min(1, subtotal / FREE_FROM);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === "ГРАНИ10") {
      setPromo("ok");
    } else {
      setPromo("err");
      setShake((v) => v + 1);
    }
  };

  const checkout = () => {
    setOrderId(`ГР-${Math.floor(1000 + Math.random() * 9000)}`);
    setStep("done");
    setPromo("idle");
    setPromoInput("");
    onCheckout();
  };

  const goCatalog = () => {
    onClose();
    scrollToId("catalog");
  };

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* затемнение */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/45 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-ink/10 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Корзина"
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h3 className="font-display text-lg font-bold">
            Корзина
            {count > 0 && (
              <span className="ml-2 text-sm font-medium text-ink-soft">
                {count} {plural(count, ["товар", "товара", "товаров"])}
              </span>
            )}
          </h3>
          <button
            onClick={onClose}
            aria-label="Закрыть корзину"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-all hover:rotate-90 hover:border-ink/50"
          >
            <IconX className="h-4.5 w-4.5" />
          </button>
        </header>

        {step === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-pine text-cream">
              <IconCheck className="h-7 w-7" />
            </span>
            <h4 className="mt-6 font-display text-2xl font-bold">Заказ {orderId} принят</h4>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Менеджер свяжется в течение 15 минут, чтобы подтвердить состав.
              Курьер уже разминает колёса — доставка по Новосибирску за 90 минут.
            </p>
            <button
              onClick={onClose}
              className="mt-8 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-pine"
            >
              Вернуться к покупкам
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <IconBag className="h-14 w-14 text-ink/20" />
            <h4 className="mt-5 font-display text-xl font-bold">Пока пусто</h4>
            <p className="mt-2 text-sm text-ink-soft">
              На полке 4 800+ средств — что-нибудь точно подойдёт именно вам.
            </p>
            <button
              onClick={goCatalog}
              className="mt-7 flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-pine"
            >
              Перейти в каталог <IconArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map(({ p, qty }) => (
                <li key={p.id} className="flex gap-4 border-b border-ink/8 py-5 last:border-0">
                  <div className="h-20 w-20 shrink-0 overflow-hidden border border-ink/10 bg-paper-2">
                    <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">{p.brand}</p>
                    <p className="mt-0.5 truncate text-sm font-semibold" title={p.name}>
                      {p.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-soft">{p.volume}</p>
                    <div className="mt-2.5 inline-flex items-center rounded-full border border-ink/15">
                      <button
                        onClick={() => onDec(p.id)}
                        aria-label="Меньше"
                        className="grid h-7 w-7 place-items-center transition-colors hover:text-pine"
                      >
                        <IconMinus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">{qty}</span>
                      <button
                        onClick={() => onInc(p.id)}
                        aria-label="Больше"
                        className="grid h-7 w-7 place-items-center transition-colors hover:text-pine"
                      >
                        <IconPlus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => onRemove(p.id)}
                      aria-label="Удалить"
                      className="text-ink/35 transition-colors hover:text-ink"
                    >
                      <IconX className="h-4 w-4" />
                    </button>
                    <p className="font-display text-sm font-bold">{fmt(p.price * qty)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="space-y-4 border-t border-ink/10 bg-cream px-6 py-5">
              {/* прогресс бесплатной доставки */}
              <div>
                <p className="flex items-center gap-2 text-xs font-medium">
                  {remaining > 0 ? (
                    <>
                      До бесплатной доставки — <b>{fmt(remaining)}</b>
                    </>
                  ) : (
                    <>
                      <IconCheck className="h-3.5 w-3.5 text-pine" />
                      <span className="font-semibold text-pine">Бесплатная доставка по Новосибирску</span>
                    </>
                  )}
                </p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className="h-full rounded-full bg-pine transition-all duration-700 ease-out"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
              </div>

              {/* промокод */}
              {promo !== "ok" && (
                <div>
                  <div key={shake} className={`flex gap-2 ${shake ? "shake" : ""}`}>
                    <input
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromo("idle");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                      placeholder="Промокод, например ГРАНИ10"
                      className="min-w-0 flex-1 rounded-full border border-ink/15 bg-paper px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-ink/40 focus:border-pine"
                    />
                    <button
                      onClick={applyPromo}
                      className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-pine"
                    >
                      ОК
                    </button>
                  </div>
                  {promo === "err" && (
                    <p className="mt-1.5 text-xs text-ink-soft">Такого промокода нет — загляните в бегущую строку наверху ;)</p>
                  )}
                </div>
              )}

              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Подытог</dt>
                  <dd className="font-medium tabular-nums">{fmt(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-pine">
                    <dt>Промокод ГРАНИ10</dt>
                    <dd className="font-medium tabular-nums">−{fmt(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Доставка</dt>
                  <dd className="font-medium tabular-nums">{delivery === 0 ? "Бесплатно" : fmt(delivery)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-ink/10 pt-3">
                  <dt className="font-semibold">Итого</dt>
                  <dd className="font-display text-xl font-bold tabular-nums">{fmt(total)}</dd>
                </div>
              </dl>

              <button
                onClick={checkout}
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-ink py-4 text-[15px] font-semibold text-cream transition-colors hover:bg-pine"
              >
                Оформить заказ
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-center text-[11px] text-ink-soft">
                Оплата при получении или онлайн · Возврат 14 дней · СБП и «Долями»
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
