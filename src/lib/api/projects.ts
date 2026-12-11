import type { Project, Technology } from "@/lib/projects";
import { mockProjects } from "./mock-projects";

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

export async function getProjects(query: ProjectsQuery = {}): Promise<Project[]> {
  if (USE_MOCK_DATA) {
    return mockProjects
      .filter((p) => p.isPublished)
      .filter((p) => !query.technology || p.technology === query.technology)
      .sort((a, b) => b.id - a.id);
  }

  const params = new URLSearchParams();
  if (query.technology) params.set("technology", query.technology);
  if (query.page) params.set("page", String(query.page));
  const qs = params.toString();

  const data = await requestJson<Project[]>(`/projects${qs ? `?${qs}` : ""}`);
  return Array.isArray(data) ? data : [];
}

// Все опубликованные slug'и — для generateStaticParams и sitemap.
export async function getAllProjectSlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return mockProjects.filter((p) => p.isPublished).map((p) => p.slug);
  }
  const projects = await getProjects();
  return projects.map((p) => p.slug);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (USE_MOCK_DATA) {
    const project = mockProjects.find((p) => p.slug === slug);
    return project && project.isPublished ? project : null;
  }

  try {
    return await requestJson<Project>(`/projects/${encodeURIComponent(slug)}`);
  } catch (error) {
    // 404 -> null (страница вызовет notFound()), остальные ошибки пробрасываем
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
