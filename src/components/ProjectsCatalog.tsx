"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Project, Technology } from "@/lib/projects";
import { TECHNOLOGY_LABELS } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

const FILTERS: { value: "all" | Technology; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "sip", label: TECHNOLOGY_LABELS.sip },
  { value: "gazobeton", label: TECHNOLOGY_LABELS.gazobeton },
];

export default function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const technology = searchParams.get("technology");

  const active: "all" | Technology =
    technology === "sip" || technology === "gazobeton" ? technology : "all";

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.technology === active);

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Фильтр по технологии"
      >
        {FILTERS.map((filter) => {
          const isActive = active === filter.value;
          const href =
            filter.value === "all"
              ? "/projects"
              : `/projects?technology=${filter.value}`;

          return (
            <Link
              key={filter.value}
              href={href}
              aria-pressed={isActive}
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

      {filtered.length === 0 ? (
        <p className="mt-12 text-lg text-muted">Проекты скоро появятся</p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
