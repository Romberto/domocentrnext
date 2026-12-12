import { siteUrl } from "@/lib/site";

export type Technology = "sip" | "gazobeton";

export type Project = {
  id: number;
  slug: string; // для URL, например "dom-120-sip"
  title: string;
  technology: Technology;
  /**
   * true — технология известна из данных; false/undefined — в источнике она
   * не указана (тогда бейдж и строку «Технология» не показываем).
   */
  technologyIsKnown?: boolean;
  area: number; // общая площадь, м²
  floors: number; // этажность
  bedrooms?: number;
  price: number; // цена под ключ, ₽
  shortDescription: string; // для карточки в каталоге
  description: string; // полное описание
  coverImage: string; // обложка для каталога
  gallery: string[]; // 3–4 фото общих видов
  floorPlans: string[]; // изображения планировок
  isPublished: boolean;
  createdAt: string;
};

export const TECHNOLOGY_LABELS: Record<Technology, string> = {
  sip: "СИП-панели",
  gazobeton: "Газобетон",
};

export function formatPrice(price: number): string {
  return `от ${price.toLocaleString("ru-RU")} ₽`;
}

// Цена может отсутствовать в данных (price = null -> 0).
export function hasPrice(price: number): boolean {
  return Number.isFinite(price) && price > 0;
}

export function formatPriceOrRequest(price: number): string {
  return hasPrice(price) ? formatPrice(price) : "Стоимость по запросу";
}

export function formatArea(area: number): string {
  return `${area} м²`;
}

export function floorsLabel(floors: number): string {
  if (floors === 1) return "1 этаж";
  if (floors >= 2 && floors <= 4) return `${floors} этажа`;
  return `${floors} этажей`;
}

export type Spec = { name: string; value: string };

/**
 * Характеристики собираем в массив пар «название — значение», чтобы новые
 * поля (габариты, комплектация, сроки и т.п.) добавлялись без правки вёрстки.
 */
export function getProjectSpecs(project: Project): Spec[] {
  const specs: Spec[] = [];

  // В данных часть полей может отсутствовать (null -> 0) — такие строки
  // не показываем, чтобы в таблице не было «0 м²» и «0 этажей».
  if (Number.isFinite(project.area) && project.area > 0) {
    specs.push({ name: "Площадь", value: formatArea(project.area) });
  }

  if (Number.isFinite(project.floors) && project.floors > 0) {
    specs.push({ name: "Этажность", value: floorsLabel(project.floors) });
  }

  if (typeof project.bedrooms === "number" && project.bedrooms > 0) {
    specs.push({ name: "Спальни", value: String(project.bedrooms) });
  }

  // Технологию показываем, только если она была указана в источнике данных.
  if (project.technologyIsKnown !== false) {
    specs.push({
      name: "Технология",
      value: TECHNOLOGY_LABELS[project.technology],
    });
  }

  return specs;
}

// Относительный путь (/images/...) превращаем в абсолютный URL для OG/sitemap.
export function absoluteImage(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${siteUrl}${src.startsWith("/") ? "" : "/"}${src}`;
}
