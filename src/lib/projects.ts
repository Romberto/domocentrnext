import { siteUrl } from "@/lib/site";

export type Technology = "sip" | "gazobeton";

export type Project = {
  id: number;
  slug: string; // для URL, например "dom-120-sip"
  title: string;
  technology: Technology;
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
  const specs: Spec[] = [
    { name: "Площадь", value: formatArea(project.area) },
    { name: "Этажность", value: floorsLabel(project.floors) },
    { name: "Технология", value: TECHNOLOGY_LABELS[project.technology] },
  ];

  if (typeof project.bedrooms === "number") {
    specs.splice(2, 0, { name: "Спальни", value: String(project.bedrooms) });
  }

  return specs;
}

// Относительный путь (/images/...) превращаем в абсолютный URL для OG/sitemap.
export function absoluteImage(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${siteUrl}${src.startsWith("/") ? "" : "/"}${src}`;
}
