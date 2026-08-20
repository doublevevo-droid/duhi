import { useState } from "react";
import { FAQS } from "../data/products";
import { IconPlus } from "./Icons";
import Reveal from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pine">05 · Вопросы</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Спрашивают чаще,<span className="text-pine"> чем «где скидки»</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Не нашли ответ? Напишите в Telegram — отвечают живые консультанты,
              обычно быстрее, чем закипает чайник.
            </p>
            <a
              href="https://t.me/"
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold transition-all duration-300 hover:border-ink hover:bg-ink hover:text-cream"
            >
              Задать вопрос
            </a>
          </Reveal>
        </div>

        <div className="border-t border-ink/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div className="border-b border-ink/10">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className="font-display text-sm font-bold text-pine/40 transition-colors group-hover:text-pine">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-[16px] font-semibold transition-colors sm:text-lg ${isOpen ? "text-pine" : ""}`}>
                      {f.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                        isOpen ? "rotate-45 border-pine bg-pine text-cream" : "border-ink/15 group-hover:border-ink/50"
                      }`}
                    >
                      <IconPlus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pl-[41px] pr-4 text-[14.5px] leading-relaxed text-ink-soft">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
