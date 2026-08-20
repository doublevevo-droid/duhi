import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const IconBag = (p: P) => (
  <svg {...base(p)}>
    <path d="M5.5 8h13l-1.1 12a1.6 1.6 0 0 1-1.6 1.5H8.2A1.6 1.6 0 0 1 6.6 20L5.5 8Z" />
    <path d="M8.8 10.5V6a3.2 3.2 0 0 1 6.4 0v4.5" />
  </svg>
);

export const IconHeart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20.1S4.7 15.6 3.1 10.9A4.9 4.9 0 0 1 12 7.3a4.9 4.9 0 0 1 8.9 3.6c-1.6 4.7-8.9 9.2-8.9 9.2Z" />
  </svg>
);

export const IconSearch = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m20 20-3.8-3.8" />
  </svg>
);

export const IconX = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconPlus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 12h16m0 0-6-6m6 6-6 6" />
  </svg>
);

export const IconArrowUpRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M6.5 17.5 17.5 6.5m0 0h-9m9 0v9" />
  </svg>
);

export const IconArrowDown = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4v16m0 0 6-6m-6 6-6-6" />
  </svg>
);

export const IconChevronDown = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);

export const IconStar = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M12 3.2 14.7 8.7l6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.6l6-.9L12 3.2Z" />
  </svg>
);

export const IconSparkle = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M12 2.8 14 9.9l7.1 2.1L14 14.1 12 21.2l-2-7.1-7.1-2.1L10 9.9l2-7.1Z" />
  </svg>
);

export const IconTruck = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.8 6.8h11v9h-11z" />
    <path d="M13.8 10.2h3.7l2.7 2.9v2.7h-2.3" />
    <circle cx="7.2" cy="17.7" r="1.8" />
    <circle cx="16.6" cy="17.7" r="1.8" />
    <path d="M9 17.8h5.6" />
  </svg>
);

export const IconPin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21.2s-6.7-5.3-6.7-10.4a6.7 6.7 0 1 1 13.4 0c0 5.1-6.7 10.4-6.7 10.4Z" />
    <circle cx="12" cy="10.6" r="2.4" />
  </svg>
);

export const IconPhone = (p: P) => (
  <svg {...base(p)}>
    <path d="M5.2 4h3.6l1.5 4.3-2.1 1.6a12.6 12.6 0 0 0 5.9 5.9l1.6-2.1L20 15.2v3.6a1.8 1.8 0 0 1-2 1.8A16.6 16.6 0 0 1 3.4 6a1.8 1.8 0 0 1 1.8-2Z" />
  </svg>
);

export const IconClock = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2.2" />
  </svg>
);

export const IconSnow = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
    <path d="m9.5 4.4 2.5 2 2.5-2M9.5 19.6l2.5-2 2.5 2" />
  </svg>
);

export const IconLeaf = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19c0-8 4.5-13 14-14-.5 9.5-5.5 14-12 14" />
    <path d="M5 19c2.5-5.5 6-9.5 10.5-12" />
  </svg>
);

export const IconShield = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5 5 6v6c0 4.6 3 7.6 7 8.5 4-.9 7-3.9 7-8.5V6l-7-2.5Z" />
    <path d="m9 11.8 2.2 2.2L15.4 9.6" />
  </svg>
);

export const IconGift = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 11.5h15V20a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-8.5Z" />
    <path d="M3.5 7.5h17v4h-17zM12 7.5V21" />
    <path d="M12 7.5S9.8 3.5 7.6 4.6C5.5 5.7 8 7.5 12 7.5Zm0 0s2.2-4 4.4-2.9c2.1 1.1-.4 2.9-4.4 2.9Z" />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconTelegram = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M21.7 4.1c.3-1-.7-1.8-1.7-1.4L2.8 9.6c-1 .4-1 1.8.1 2.1l4.4 1.4 1.6 5.2c.3.9 1.4 1.1 2 .4l2.3-2.7 4.3 3.2c.7.5 1.7.1 1.9-.8l2.3-14.3ZM9 12.9l8.6-6.3c.3-.2.6.2.4.4l-7 6.9-.3 3-1.7-4Z" />
  </svg>
);

export const IconVk = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M12.9 17.8c-5.9 0-9.3-4.1-9.4-10.9h3c.1 5 2.3 7.1 4 7.5V6.9h2.8v4.3c1.7-.2 3.5-2.1 4.1-4.3h2.8a8 8 0 0 1-3.7 5.4 8.3 8.3 0 0 1 4.2 5.5h-3.1a5.2 5.2 0 0 0-4.3-3.9v3.9h-1.4Z" />
  </svg>
);

export const IconWhatsapp = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6Z" />
    <path d="M8.8 8.4c.4 2.9 3.9 6.3 6.8 6.8l1-1.7-2.2-1-.8.8c-1-.4-2.5-1.9-2.9-2.9l.8-.8-1-2.2-1.7 1Z" fill="currentColor" stroke="none" />
  </svg>
);
