import Link from "next/link";
import type { Technology } from "@/lib/projects";
import { catalogHref } from "@/lib/projects-catalog";
import { paginationRange } from "@/lib/api/pagination";

type PaginationProps = {
  technology?: Technology;
  currentPage: number;
  totalPages: number;
};

const BASE =
  "inline-flex h-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] px-4 text-base font-bold transition-colors";
const IDLE =
  "border border-ink/20 bg-white text-ink hover:border-wood hover:text-wood";
const ACTIVE = "bg-forest text-white";
const DISABLED = "border border-ink/10 bg-white text-muted/50";

/**
 * Постраничная навигация каталога: обычные ссылки next/link, поэтому работает
 * без JS и индексируется. Каждая ссылка ведёт на якорь начала списка проектов.
 */
export default function Pagination({
  technology,
  currentPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const link = (page: number) => catalogHref({ technology, page });

  return (
    <nav
      aria-label="Постраничная навигация"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={link(currentPage - 1)}
          aria-label="Предыдущая страница"
          className={`${BASE} ${IDLE}`}
        >
          Назад
        </Link>
      ) : (
        <span aria-disabled="true" className={`${BASE} ${DISABLED}`}>
          Назад
        </span>
      )}

      {paginationRange(totalPages, currentPage).map((page, index) =>
        page === null ? (
          <span
            key={`gap-${index}`}
            aria-hidden="true"
            className="inline-flex h-11 min-w-[44px] items-center justify-center text-base text-muted"
          >
            …
          </span>
        ) : (
          <Link
            key={page}
            href={link(page)}
            aria-label={`Страница ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`${BASE} ${page === currentPage ? ACTIVE : IDLE}`}
          >
            {page}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={link(currentPage + 1)}
          aria-label="Следующая страница"
          className={`${BASE} ${IDLE}`}
        >
          Вперёд
        </Link>
      ) : (
        <span aria-disabled="true" className={`${BASE} ${DISABLED}`}>
          Вперёд
        </span>
      )}
    </nav>
  );
}