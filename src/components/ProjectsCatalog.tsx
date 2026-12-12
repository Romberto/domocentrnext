import Link from "next/link";
import type { Project, Technology } from "@/lib/projects";
import { TECHNOLOGY_LABELS } from "@/lib/projects";
import { catalogPath, PROJECTS_LIST_ID } from "@/lib/projects-catalog";
import ProjectCard from "@/components/ProjectCard";
import Pagination from "@/components/Pagination";

type FilterValue = "all" | Technology;

type ProjectsCatalogProps = {
  projects: Project[];
  total: number;
  technology?: Technology;
  page: number;
  totalPages: number;
};

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "sip", label: TECHNOLOGY_LABELS.sip },
  { value: "gazobeton", label: TECHNOLOGY_LABELS.gazobeton },
];

/**
 * Каталог проектов. Фильтр по технологии — обычные ссылки: состояние живёт в
 * URL, поэтому фильтрация, сортировка и пагинация считаются на сервере,
 * а смена фильтра автоматически возвращает на первую страницу.
 */
export default function ProjectsCatalog({
  projects,
  total,
  technology,
  page,
  totalPages,
}: ProjectsCatalogProps) {
  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Фильтр по технологии"
      >
        {FILTERS.map((filter) => {
          const isActive =
            filter.value === "all" ? !technology : filter.value === technology;
          // Смена фильтра возвращает на первую страницу и открывает каталог
          // с самого начала (без якоря) — панель фильтров остаётся на виду.
          const href = catalogPath({
            technology: filter.value === "all" ? undefined : filter.value,
            page: 1,
          });

          return (
            <Link
              key={filter.value}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "inline-flex h-11 min-h-[44px] items-center justify-center rounded-[10px] bg-forest px-5 text-base font-bold text-white"
                  : "inline-flex h-11 min-h-[44px] items-center justify-center rounded-[10px] border border-ink/20 bg-white px-5 text-base font-bold text-ink transition-colors hover:border-wood hover:text-wood"
              }
            >
              {filter.label}
            </Link>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {total > 0
          ? `Найдено проектов: ${total}${
              totalPages > 1 ? ` · страница ${page} из ${totalPages}` : ""
            }`
          : "Ничего не найдено"}
      </p>

      <div
        id={PROJECTS_LIST_ID}
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {projects.length === 0 && (
        <p className="mt-4 text-lg text-muted">Проекты скоро появятся</p>
      )}

      <Pagination
        technology={technology}
        currentPage={page}
        totalPages={totalPages}
      />
    </div>
  );
}