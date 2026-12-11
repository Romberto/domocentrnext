export const CONTACTS = {
  phone: "+7 903 386 05 17",
  phoneHref: "tel:+79033860517",
  address: "г.Саратов, ул. Аэропорт 30/6 ст9",
  email: "korhoff@mail.ru",
} as const;

export const ICONS_DIR = "/images";

export const MESSENGER_LINKS = [
  {
    id: "max",
    label: "MAX",
    ariaLabel: "Написать нам в MAX",
    href: "https://max.ru/join/XRw_ttTTAyfhtDAX4Gwj95ni2MnDPj6Ji7p0WUraZN4",
    icon: "max.svg",
  },
  {
    id: "telegram",
    label: "Telegram",
    ariaLabel: "Написать нам в Telegram",
    href: "https://t.me/domocentr64",
    icon: "telegram.svg",
  },
] as const;

export const NAV = [
  { label: "Наши проекты", href: "https://domocentr.pro/projects.html" },
] as const;

export type Stat = {
  value: string;
  label: string;
};

export const HERO_STATS: Stat[] = [
  { value: "от 35 000 ₽", label: "за м²" },
  { value: "1000+", label: "построенных домов" },
  { value: "10+", label: "лет на рынке" },
  { value: "5 лет", label: "гарантии" },
  { value: "помощь", label: "с ипотекой" },
];

export type Tech = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  price: string;
  cta: string;
};

export const TECHNOLOGIES: Tech[] = [
  {
    id: "sip",
    title: "Дома из СИП-панелей",
    image: "/images/sip.png",
    imageAlt: "Дом из СИП-панелей",
    description: "Быстро, тепло и экономично в эксплуатации",
    features: [
      "Монтаж коробки за 7 дней",
      "Низкие затраты на отопление",
      "Лёгкий фундамент и экономия бюджета",
    ],
    price: "от 35 000 ₽/м²",
    cta: "Рассчитать СИП-дом",
  },
  {
    id: "gazobeton",
    title: "Дома из газобетона",
    image: "/images/gazobeton.jpeg",
    imageAlt: "Дом из газобетона",
    description: "Капитальный дом на поколения, привычный и надёжный",
    features: [
      "Долговечность и негорючесть",
      "Комфортный микроклимат",
      "Любая архитектура и планировка",
    ],
    price: "от 55 000 ₽/м²",
    cta: "Рассчитать газобетон",
  },
];

export type Advantage = {
  number: string;
  title: string;
  text: string;
};

export const ADVANTAGES: Advantage[] = [
  {
    number: "01",
    title: "Индивидуальный проект",
    text: "Строим по вашему проекту или поможем разработать его с нуля.",
  },
  {
    number: "02",
    title: "Свои бригады",
    text: "Работают штатные строители — без посредников и субподряда.",
  },
  {
    number: "03",
    title: "Цена в договоре",
    text: "Стоимость и сроки закреплены — без скрытых доплат.",
  },
  {
    number: "04",
    title: "Гарантия на дом",
    text: "5 лет гарантии на конструктив и работы, сервис после сдачи.",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  text: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Консультация",
    text: "Обсуждаем задачу, участок и бюджет, отвечаем на вопросы.",
  },
  {
    number: "02",
    title: "Проект и смета",
    text: "Готовим проект и подробную смету с фиксированной ценой.",
  },
  {
    number: "03",
    title: "Договор",
    text: "Закрепляем цену, сроки и гарантии в договоре.",
  },
  {
    number: "04",
    title: "Строительство",
    text: "Строим дом по согласованному графику — от фундамента до кровли.",
  },
  {
    number: "05",
    title: "Сдача дома",
    text: "Передаём готовый дом с гарантией и сервисной поддержкой.",
  },
];

export const FORM_SUBJECT_OPTIONS = [
  "Дом из СИП-панелей",
  "Дом из газобетона",
  "Пока не знаю, нужна консультация",
] as const;
