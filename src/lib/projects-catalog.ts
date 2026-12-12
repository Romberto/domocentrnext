import type { Metadata } from "next";
import type { Technology } from "@/lib/projects";

// ============================================================================
//  Каталог /projects: статические маршруты, ссылки, заголовки и SEO.
//  Схема URL (output: "export" не умеет читать searchParams):
//    /projects/                                — все технологии, стр. 1
//    /projects/page/2/                         — все технологии, стр. 2+
//    /projects/technology/sip/                 — фильтр, стр. 1
//    /projects/technology/sip/page/2/          — фильтр, стр. 2+
// ============================================================================

/** id сетки карточек: ссылки пагинации и фильтра открывают список с этого места. */
export const PROJECTS_LIST_ID = "projects-list";

export type CatalogParams = {
  technology?: Technology;
  page: number;
};

/** Проверка сегмента URL: "sip" | "gazobeton". */
export function isTechnology(value: string): value is Technology {
  return value === "sip" || value === "gazobeton";
}

/** Путь страницы каталога без якоря — используется в canonical и prev/next. */
export function catalogPath({ technology, page }: CatalogParams): string {
  const base = technology ? `/projects/technology/${technology}` : "/projects";
  const path = page > 1 ? `${base}/page/${page}` : base;
  return `${path}/`;
}

/** Ссылка на страницу каталога с переходом к началу списка проектов. */
export function catalogHref(params: CatalogParams): string {
  return `${catalogPath(params)}#${PROJECTS_LIST_ID}`;
}

// Заголовки каталога: явные формы слов, чтобы не склонять лейблы автоматически.
const CATALOG_TITLE: Record<Technology, string> = {
  sip: "Проекты домов из СИП-панелей",
  gazobeton: "Проекты домов из газобетона",
};

/** Заголовок каталога с фильтром по технологии. */
export function catalogHeading(technology?: Technology): string {
  return technology ? CATALOG_TITLE[technology] : "Наши проекты";
}

function catalogBaseDescription(technology?: Technology): string {
  if (technology === "sip") {
    return "Каталог проектов домов из СИП-панелей под ключ в Саратове и области: площадь, этажность и цены. Выберите проект или закажите индивидуальный.";
  }
  if (technology === "gazobeton") {
    return "Каталог проектов домов из газобетона под ключ в Саратове и области: площадь, этажность и цены. Выберите проект или закажите индивидуальный.";
  }
  return "Каталог проектов домов из СИП-панелей и газобетона под ключ в Саратове. Выберите материал и планировку или закажите индивидуальный проект.";
}

/** title/description страницы: номер страницы добавляется только со второй. */
export function catalogTitle(params: CatalogParams): string {
  const title = catalogHeading(params.technology);
  return params.page > 1 ? `${title} — страница ${params.page}` : title;
}

export function catalogDescription(params: CatalogParams): string {
  const description = catalogBaseDescription(params.technology);
  return params.page > 1
    ? `${description} Страница ${params.page}.`
    : description;
}

/**
 * Метаданные страницы каталога: свой canonical для каждой страницы,
 * rel="prev"/"next" через `alternates.pagination` и title/description
 * с номером страницы.
 */
export function catalogMetadata(
  params: CatalogParams,
  totalPages = 1,
): Metadata {
  const previous =
    params.page > 1 ? catalogPath({ ...params, page: params.page - 1 }) : null;
  const next =
    params.page < totalPages ? catalogPath({ ...params, page: params.page + 1 }) : null;

  return {
    title: catalogTitle(params),
    description: catalogDescription(params),
    alternates: { canonical: catalogPath(params) },
    pagination: { previous, next },
  };
}