import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsPageView from "@/components/ProjectsPageView";
import { getProjectsPage } from "@/lib/api/projects";
import { catalogMetadata } from "@/lib/projects-catalog";

type Props = { params: Promise<{ page: string }> };

/** Парсит номер страницы из сегмента URL: только целые числа >= 1. */
function parsePage(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : null;
}

/**
 * Статический экспорт: генерируем страницы 1..N, где /projects/page/1/
 * показывает первую страницу с canonical на /projects/ (страница 1 доступна
 * и без номера в URL). Номер вне диапазона или нечисловой сегмент -> 404.
 */
export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ page: string }[]> {
  const { totalPages } = await getProjectsPage({ page: 1 });
  return Array.from({ length: totalPages }, (_, index) => ({
    page: String(index + 1),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const parsed = parsePage(page);
  if (parsed === null) return catalogMetadata({ page: 1 });

  const { totalPages } = await getProjectsPage({ page: parsed });
  return catalogMetadata({ page: parsed }, totalPages);
}

export default async function ProjectsNumberedPage({ params }: Props) {
  const { page } = await params;
  const parsed = parsePage(page);

  const result = await getProjectsPage({ page: parsed ?? 1 });
  // Страницы вне диапазона (или нечисловой сегмент) не существуют.
  if (parsed === null || parsed !== result.page) notFound();

  return <ProjectsPageView page={parsed} />;
}