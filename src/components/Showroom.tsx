import { STORES } from "../data/products";
import {
  IconArrowUpRight,
  IconClock,
  IconPhone,
  IconPin,
  IconTruck,
} from "./Icons";
import Reveal from "./Reveal";

const DELIVERY = [
  {
    icon: IconTruck,
    title: "Курьер по городу",
    text: "90 минут в часы работы. 290 ₽, бесплатно от 2 000 ₽.",
  },
  {
    icon: IconPin,
    title: "Самовывоз",
    text: "Готов через 2 часа из любого шоурума. Консультация — бесплатно.",
  },
  {
    icon: IconClock,
    title: "По области",
    text: "СДЭК и Почта России, от 2 дней. От 350 ₽, бесплатно от 5 000 ₽.",
  },
];

function MapSvg() {
  return (
    <svg viewBox="0 0 640 440" className="h-full w-full" role="img" aria-label="Схема Новосибирска с магазинами «Грани»">
      {/* сетка улиц */}
      <g stroke="rgba(248,246,241,0.07)" strokeWidth="1">
        {[70, 150, 230, 310, 390, 470, 550].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="440" />
        ))}
        {[60, 140, 220, 300, 380].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="640" y2={y} />
        ))}
        <path d="M0 330 240 90" />
        <path d="M420 440 640 240" />
      </g>

      {/* Обь */}
      <path
        d="M310 -10 C 285 80, 345 150, 330 220 C 315 295, 250 335, 265 450"
        fill="none"
        stroke="rgba(248,246,241,0.12)"
        strokeWidth="44"
        strokeLinecap="round"
      />
      <text x="298" y="120" fill="rgba(248,246,241,0.35)" fontSize="12" fontStyle="italic" transform="rotate(78 298 120)">
        река Обь
      </text>
      {/* Обское море */}
      <ellipse cx="470" cy="430" rx="170" ry="70" fill="rgba(248,246,241,0.09)" />
      <text x="430" y="418" fill="rgba(248,246,241,0.35)" fontSize="12" fontStyle="italic">
        Обское море
      </text>

      {/* метро */}
      <g>
        <rect x="346" y="196" width="18" height="18" rx="3" fill="rgba(248,246,241,0.14)" />
        <text x="355" y="209.5" textAnchor="middle" fill="rgba(248,246,241,0.85)" fontSize="11" fontWeight="700">
          М
        </text>
        <text x="370" y="209.5" fill="rgba(248,246,241,0.45)" fontSize="11">
          пл. Ленина
        </text>
      </g>

      {/* пин: Центр */}
      <g>
        <circle cx="390" cy="160" r="20" fill="rgba(224,180,170,0.4)" className="pin-ping" />
        <circle cx="390" cy="160" r="7.5" fill="#e0b4aa" stroke="#15271c" strokeWidth="2.5" />
        <text x="406" y="156" fill="#f8f6f1" fontSize="13" fontWeight="600">
          Грани · Центр
        </text>
        <text x="406" y="172" fill="rgba(248,246,241,0.55)" fontSize="11">
          Красный пр., 99
        </text>
      </g>

      {/* пин: Академ */}
      <g>
        <circle cx="430" cy="340" r="20" fill="rgba(159,176,148,0.4)" className="pin-ping" style={{ animationDelay: "1.2s" }} />
        <circle cx="430" cy="340" r="7.5" fill="#9fb094" stroke="#15271c" strokeWidth="2.5" />
        <text x="310" y="336" fill="#f8f6f1" fontSize="13" fontWeight="600" textAnchor="end">
          Грани · Академ
        </text>
        <text x="310" y="352" fill="rgba(248,246,241,0.55)" fontSize="11" textAnchor="end">
          Морской пр., 24
        </text>
      </g>

      {/* компас и масштаб */}
      <g transform="translate(590 46)" stroke="rgba(248,246,241,0.4)" fill="none">
        <circle r="16" />
        <path d="M0 -9 4 5 0 2 -4 5Z" fill="rgba(248,246,241,0.5)" stroke="none" />
      </g>
      <text x="586" y="78" fill="rgba(248,246,241,0.4)" fontSize="10" textAnchor="middle">
        С
      </text>
      <g stroke="rgba(248,246,241,0.4)">
        <line x1="46" y1="404" x2="126" y2="404" />
        <line x1="46" y1="399" x2="46" y2="409" />
        <line x1="126" y1="399" x2="126" y2="409" />
      </g>
      <text x="86" y="394" textAnchor="middle" fill="rgba(248,246,241,0.4)" fontSize="10">
        ≈ 5 км
      </text>
    </svg>
  );
}

export default function Showroom() {
  return (
    <section id="stores" className="scroll-mt-28 bg-pine-deep py-20 text-cream lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blush">04 · Магазины и доставка</p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Где нас искать<span className="text-blush"> в Новосибирске</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* карточки магазинов */}
          <div className="space-y-5 lg:col-span-2">
            {STORES.map((s, i) => (
              <Reveal key={s.name} delay={i * 100}>
                <article className="group border border-cream/12 bg-cream/[0.03] p-6 transition-colors duration-300 hover:border-cream/40">
                  <h3 className="font-display text-lg font-bold">{s.name}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                    <li className="flex items-start gap-2.5">
                      <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-blush" /> {s.address}
                    </li>
                    <li className="flex items-start gap-2.5">
                      <IconArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-blush" /> {s.metro}
                    </li>
                    <li className="flex items-start gap-2.5">
                      <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-blush" /> {s.hours}
                    </li>
                    <li className="flex items-start gap-2.5">
                      <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
                      <a href={s.phoneHref} className="transition-colors hover:text-cream">
                        {s.phone}
                      </a>
                    </li>
                  </ul>
                  <a
                    href={s.map}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-300 hover:bg-cream hover:text-ink"
                  >
                    Маршрут в 2ГИС <IconArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          {/* карта + доставка */}
          <div className="lg:col-span-3">
            <Reveal delay={120}>
              <div className="aspect-[16/11] border border-cream/12 bg-cream/[0.02] p-2 sm:aspect-[16/10]">
                <MapSvg />
              </div>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {DELIVERY.map((d, i) => (
                <Reveal key={d.title} delay={i * 90}>
                  <div className="h-full border border-cream/12 p-5 transition-colors duration-300 hover:border-cream/35">
                    <d.icon className="h-6 w-6 text-blush" />
                    <p className="mt-3 text-sm font-semibold">{d.title}</p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream/60">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
