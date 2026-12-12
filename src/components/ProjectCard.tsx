import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import {
  formatArea,
  floorsLabel,
  formatPriceOrRequest,
  TECHNOLOGY_LABELS,
} from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const meta = [
    project.area > 0 ? formatArea(project.area) : null,
    project.floors > 0 ? floorsLabel(project.floors) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-[12px] border border-ink/10 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 820px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {project.technologyIsKnown !== false && (
          <span className="absolute left-3 top-3 rounded-[6px] bg-forest/90 px-2.5 py-1 text-xs font-bold text-white">
            {TECHNOLOGY_LABELS[project.technology]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-extrabold text-ink">{project.title}</h3>
        {meta && <p className="mt-2 text-sm text-muted">{meta}</p>}
        <p className="mt-3 text-xl font-extrabold text-wood">
          {formatPriceOrRequest(project.price)}
        </p>

        <span className="mt-5 inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] border border-wood px-6 text-base font-bold text-wood transition-colors group-hover:bg-wood group-hover:text-white">
          Подробнее
        </span>
      </div>
    </Link>
  );
}
