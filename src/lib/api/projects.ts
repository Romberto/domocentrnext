import type { Project, Technology } from "@/lib/projects";
import { mockProjects } from "./mock-projects";
import { sortProjects } from "./sort-projects";
import {
  buildProjectsPage,
  paginateProjects,
  PROJECTS_PAGE_SIZE,
} from "./pagination";
import type { ProjectsPage } from "./pagination";

// API-слой проектов. Работает в двух режимах:
//  - USE_MOCK_DATA=true (или API_URL не задан) -> данные из mock-projects.ts;
//  - иначе -> запросы к реальному API по адресу API_URL.
// Компоненты ничего не знают о режиме — они вызывают эти функции.

const API_URL = process.env.API_URL ?? "";
const USE_MOCK_DATA = process.env.USE_MOCK_DATA === "true" || !API_URL;
const REQUEST_TIMEOUT_MS = 8000;

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function requestJson<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(`Ошибка API: ${response.status}`, response.status);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiError("Таймаут запроса к API");
    }
    throw new ApiError("Не удалось получить данные с API");
  } finally {
    clearTimeout(timer);
  }
}

export type ProjectsQuery = {
  technology?: Technology;
  page?: number;
};

// Размер страницы каталога — единая константа для mock-режима и маршрутов.
// (PROJECTS_PAGE_SIZE = 20, см. lib/api/pagination.ts)

// В projects.json сейчас у всех записей isPublished: false. Чтобы mock-режим
// не показывал пустой каталог, при отсутствии хотя бы одного опубликованного
// проекта считаем видимыми все. Как только появится хотя бы один
// isPublished: true — фильтр снова начнёт работать штатно.
const MOCK_HAS_ANY_PUBLISHED = mockProjects.some((p) => p.isPublished);

if (USE_MOCK_DATA && !MOCK_HAS_ANY_PUBLISHED && mockProjects.length > 0) {
  console.warn(
    `[projects] В projects.json нет ни одной записи с isPublished: true — mock-режим показывает все ${mockProjects.length} проектов. Выставьте isPublished: true, чтобы фильтр снова работал.`,
  );
}

function isMockVisible(project: Project): boolean {
  return MOCK_HAS_ANY_PUBLISHED ? project.isPublished : true;
}

export async function getProjects(query: ProjectsQuery = {}): Promise<Project[]> {
  if (USE_MOCK_DATA) {
    // Порядок операций: фильтр -> сортировка -> пагинация. Сортировка идёт по
    // всему списку, иначе страницы получат несогласованный порядок карточек.
    const filtered = sortProjects(
      mockProjects
        .filter(isMockVisible)
        .filter((p) => !query.technology || p.technology === query.technology),
    );

    // Пагинация применяется только когда запрошена конкретная страница.
    if (query.page && query.page > 0) {
      const start = (query.page - 1) * PROJECTS_PAGE_SIZE;
      return filtered.slice(start, start + PROJECTS_PAGE_SIZE);
    }

    return filtered;
  }

  const params = new URLSearchParams();
  if (query.technology) params.set("technology", query.technology);
  if (query.page) params.set("page", String(query.page));
  const qs = params.toString();

  const data = await requestJson<Project[]>(`/projects${qs ? `?${qs}` : ""}`);
  return Array.isArray(data) ? data : [];
}

// Фильтр каталога: если технология в источнике не указана (в данных такой
// проект лежит как "sip"), в разделах "СИП-панели"/"Газобетон" его не показываем.
function matchesListingTechnology(
  project: Project,
  technology?: Technology,
): boolean {
  if (!technology) return true;
  return project.technology === technology && project.technologyIsKnown !== false;
}

// Ответ реального API каталога: список страницы + общее количество.
type ProjectsApiPageDto = { items?: Project[]; total?: number };

/**
 * Одна страница каталога: фильтр -> сортировка -> пагинация, плюс total и
 * totalPages. Это единственное место, где переключается источник данных
 * (mockProjects или реальный API) — страницы и компоненты о нём не знают.
 */
export async function getProjectsPage(
  query: ProjectsQuery = {},
): Promise<ProjectsPage> {
  const requestedPage = query.page && query.page > 0 ? Math.trunc(query.page) : 1;

  if (USE_MOCK_DATA) {
    const filtered = sortProjects(
      mockProjects
        .filter(isMockVisible)
        .filter((project) =>
          matchesListingTechnology(project, query.technology),
        ),
    );
    return paginateProjects(filtered, requestedPage);
  }

  const params = new URLSearchParams({
    page: String(requestedPage),
    pageSize: String(PROJECTS_PAGE_SIZE),
  });
  if (query.technology) params.set("technology", query.technology);

  const data = await requestJson<ProjectsApiPageDto | Project[]>(
    `/projects?${params.toString()}`,
  );
  const items = Array.isArray(data) ? data : (data.items ?? []);
  const total = Array.isArray(data)
    ? items.length
    : typeof data.total === "number" && data.total >= items.length
      ? data.total
      : items.length;

  return buildProjectsPage(items, total, requestedPage);
}

// Все slug'и, доступные в mock-режиме — для generateStaticParams и sitemap.
export async function getAllProjectSlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return mockProjects.filter(isMockVisible).map((p) => p.slug);
  }
  const projects = await getProjects();
  return projects.map((p) => p.slug);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (USE_MOCK_DATA) {
    const project = mockProjects.find((p) => p.slug === slug);
    return project && isMockVisible(project) ? project : null;
  }

  try {
    return await requestJson<Project>(`/projects/${encodeURIComponent(slug)}`);
  } catch (error) {
    // 404 -> null (страница вызовет notFound()), остальные ошибки пробрасываем
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
