import type { Project } from "@/lib/projects";

// ============================================================================
//  Пагинация каталога. Размер страницы задаётся ровно одним местом ниже —
//  и API-слой, и статические маршруты берут его отсюда.
// ============================================================================

export const PROJECTS_PAGE_SIZE = 20;

export type ProjectsPage = {
  items: Project[];
  /** Всего проектов в выборке (после фильтра по технологии). */
  total: number;
  /** Текущая страница, всегда в диапазоне 1..totalPages. */
  page: number;
  pageSize: number;
  totalPages: number;
};

/** Приводит номер страницы к допустимому диапазону (1..totalPages). */
export function clampPage(page: number, totalPages: number): number {
  const parsed = Number.isFinite(page) ? Math.trunc(page) : 1;
  return Math.min(Math.max(parsed || 1, 1), Math.max(totalPages, 1));
}

export function totalPagesOf(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(Math.max(total, 0) / Math.max(pageSize, 1)));
}

/** Собирает ответ пагинации из уже полученных элементов и общего количества. */
export function buildProjectsPage(
  items: Project[],
  total: number,
  page: number,
  pageSize: number = PROJECTS_PAGE_SIZE,
): ProjectsPage {
  const totalPages = totalPagesOf(total, pageSize);
  return { items, total, page: clampPage(page, totalPages), pageSize, totalPages };
}

/** Делит полный список на страницу page (индексация с 1). */
export function paginateProjects(
  projects: readonly Project[],
  page: number,
  pageSize: number = PROJECTS_PAGE_SIZE,
): ProjectsPage {
  const total = projects.length;
  const totalPages = totalPagesOf(total, pageSize);
  const safePage = clampPage(page, totalPages);
  const start = (safePage - 1) * pageSize;
  return buildProjectsPage(
    projects.slice(start, start + pageSize),
    total,
    safePage,
    pageSize,
  );
}

/**
 * Список номеров страниц для пагинации: всегда первая и последняя, вокруг
 * текущей — по одному соседу; пропуски заменяются многоточием (null).
 * Пример: 1 … 4 5 6 … 12
 */
export function paginationRange(
  totalPages: number,
  currentPage: number,
): Array<number | null> {
  const pages = Math.max(totalPages, 1);
  const current = clampPage(currentPage, pages);
  const result: Array<number | null> = [];

  for (let page = 1; page <= pages; page += 1) {
    const isEdge = page === 1 || page === pages;
    const isNear = Math.abs(page - current) <= 1;
    if (isEdge || isNear) {
      result.push(page);
    } else if (result[result.length - 1] !== null) {
      result.push(null);
    }
  }

  return result;
}