export type Category = "care" | "makeup" | "parfum" | "body";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  volume: string;
  rating: number;
  reviews: number;
  badge?: string;
  hit?: boolean;
  desc: string;
  img: string;
}

const img = (id: string) =>
  `https://image.qwenlm.ai/generated-images/${id}/_result.png`;

export const IMAGES = {
  hero: img("23329fab-f0be-4465-ab68-0613b662ea73"),
  showroom: img("125a8eaa-e6d2-406a-a457-110380cfc7ac"),
  gift: img("f3cf8333-5d98-46d3-9796-9e8cd3de131c"),
};

export const fmt = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "care", label: "Уход" },
  { id: "makeup", label: "Макияж" },
  { id: "parfum", label: "Парфюм" },
  { id: "body", label: "Тело и волосы" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Крем с церамидами Cera Barrier",
    brand: "LIKATO",
    category: "care",
    price: 1690,
    volume: "50 мл",
    rating: 4.9,
    reviews: 214,
    badge: "Хит",
    hit: true,
    desc: "Восстанавливает липидный барьер и держит влагу даже в −30 °C — главный must-have сибирской зимы.",
    img: img("e903709d-ce46-48c4-ab7c-73010c1bf160"),
  },
  {
    id: "p2",
    name: "Антиоксидантная сыворотка Vitamin C 10%",
    brand: "Levrana",
    category: "care",
    price: 940,
    volume: "30 мл",
    rating: 4.8,
    reviews: 167,
    hit: true,
    desc: "Сияние и ровный тон: стабильная форма витамина C, феруловая кислота и экстракт шиповника.",
    img: img("ef626fd1-e841-4fe7-8407-7ca390ecd61b"),
  },
  {
    id: "p3",
    name: "Пенка для умывания Clean Cloud",
    brand: "ARAVIA",
    category: "care",
    price: 720,
    volume: "160 мл",
    rating: 4.7,
    reviews: 98,
    badge: "Новинка",
    desc: "Облачное очищение без стянутости: молочная кислота, пантенол и нейтральный pH 5.5.",
    img: img("4ed9f03f-2bd7-4e38-9a9a-4002c45164c7"),
  },
  {
    id: "p4",
    name: "Солнцезащитный флюид Sun Veil SPF 50+",
    brand: "Icon Skin",
    category: "care",
    price: 1150,
    oldPrice: 1390,
    volume: "50 мл",
    rating: 4.9,
    reviews: 301,
    badge: "−17 %",
    hit: true,
    desc: "Невидимая защита даже в снежный день: UV-фильтры широкого спектра без белых следов.",
    img: img("6f09f254-9d5b-4fa2-9a6f-f2fc7ef26a02"),
  },
  {
    id: "p5",
    name: "Матовая помада Taiga Nude",
    brand: "SHIK",
    category: "makeup",
    price: 1290,
    volume: "3,5 г",
    rating: 4.8,
    reviews: 143,
    desc: "Насыщенный таёжный нюд, который не сушит губы: масла ши и жожоба прямо в формуле.",
    img: img("fe762a3d-c429-4fdd-b785-ff7b3300eee8"),
  },
  {
    id: "p6",
    name: "Палетка теней Siberian Dusk, 9 оттенков",
    brand: "Eva Mosaic",
    category: "makeup",
    price: 1990,
    volume: "9 × 1,2 г",
    rating: 4.6,
    reviews: 77,
    badge: "Новинка",
    desc: "Матовые таупы, тёплый песок и глубокий хвойный — палитра сибирских сумерек в одном кейсе.",
    img: img("43205367-f968-449f-bada-ace0f60299ac"),
  },
  {
    id: "p7",
    name: "Парфюмерная вода Nord Eau",
    brand: "Новая Заря",
    category: "parfum",
    price: 2490,
    volume: "50 мл",
    rating: 4.9,
    reviews: 188,
    badge: "Эксклюзив",
    hit: true,
    desc: "Морошка, кедр и белый мускус — аромат, собранный по нотам тайги. Держится до 10 часов.",
    img: img("6dd41ee7-ff77-42ea-8f18-7257f4be3cb0"),
  },
  {
    id: "p8",
    name: "Масло для тела и волос Cedar & Silk",
    brand: "Botavikos",
    category: "body",
    price: 890,
    volume: "100 мл",
    rating: 4.7,
    reviews: 64,
    desc: "Сухое масло с экстрактом кедра: питание кожи и кончиков волос без липкости за 30 секунд.",
    img: img("b22101f7-bdb5-4034-acfb-8c5500e163bf"),
  },
];

export const BRANDS = [
  "LIKATO",
  "LEVRANA",
  "ARAVIA",
  "ICON SKIN",
  "SHIK",
  "EVA MOSAIC",
  "НОВАЯ ЗАРЯ",
  "BOTAVIKOS",
  "ART-VISAGE",
  "MIXIT",
  "PLANETA ORGANICA",
  "SAMOSELIE",
];

export const TICKER = [
  "Бесплатная доставка по Новосибирску от 2 000 ₽",
  "Самовывоз — Красный проспект, 99",
  "Ежедневно 10:00 — 21:00",
  "Промокод ГРАНИ10 — скидка 10 %",
  "Новинки на полке каждую среду",
];

export const FAQS = [
  {
    q: "Это точно оригинальная косметика?",
    a: "Да. Мы работаем по прямым контрактам с брендами и официальными дистрибьюторами, каждая партия приходит с декларациями соответствия и проходит маркировку «Честный знак». Документы на любое средство покажем по запросу — в шоуруме или в чате.",
  },
  {
    q: "Как быстро привезёте заказ по Новосибирску?",
    a: "Своя курьерская служба доставляет по городу за 90 минут в часы работы магазина. В Академгородок, Кольцово и ОбьГЭС — в день заказа. По Новосибирской области отправляем СДЭК и Почтой России от 2 дней.",
  },
  {
    q: "Можно ли вернуть или обменять товар?",
    a: "Невскрытые средства принимаем в течение 14 дней без вопросов — достаточно чека или номера заказа. Вскрытый уход обмену не подлежит по закону, но если средство вызвало реакцию, пришлите фото — разберёмся индивидуально и предложим замену.",
  },
  {
    q: "Какие способы оплаты доступны?",
    a: "СБП, карты «Мир», Visa и Mastercard, наличные или перевод курьеру, а также оплата частями «Долями» — 4 платежа без переплат. Подарочные сертификаты тоже принимаем, онлайн и офлайн.",
  },
  {
    q: "Есть ли подарочные сертификаты?",
    a: "Да, номиналом от 1 000 до 10 000 ₽ — электронные (приходят на почту за минуту) и пластиковые в крафтовом конверте, их можно забрать в любом шоуруме. Срок действия — 12 месяцев, суммируются с бонусами клуба.",
  },
];

export const STORES = [
  {
    name: "Грани · Центр",
    address: "Красный проспект, 99",
    metro: "м. «Площадь Ленина», 4 мин пешком",
    hours: "Ежедневно 10:00 — 21:00",
    phone: "+7 (383) 210-44-90",
    phoneHref: "tel:+73832104490",
    map: "https://2gis.ru/novosibirsk/search/Красный%20проспект%2C%2099",
  },
  {
    name: "Грани · Академ",
    address: "Морской проспект, 24",
    metro: "Академгородок, ост. «ДК Академия»",
    hours: "Ежедневно 10:00 — 20:00",
    phone: "+7 (383) 335-18-02",
    phoneHref: "tel:+73833351802",
    map: "https://2gis.ru/novosibirsk/search/Морской%20проспект%2C%2024",
  },
];
