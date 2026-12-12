import type { Project, Technology } from "@/lib/projects";
import projectsJson from "./projects.json";

// ============================================================================
//  Источник данных — src/lib/api/projects.json (единственный источник правды).
//  Чтобы добавить/изменить проект, редактируйте только projects.json.
//  API-слой, компоненты и страницы менять не нужно.
// ============================================================================

// Сырая форма записи из projects.json — часть полей может быть null/пустой.
type RawProject = {
  id: number;
  slug: string;
  title: string;
  technology: string | null;
  area: number | null;
  floors: number | null;
  price: number | null;
  shortDescription: string | null;
  description: string | null;
  coverImage: string | null;
  gallery: string[] | null;
  floorPlans: string[] | null;
  isPublished: boolean;
  createdAt: string;
};

// resolveJsonModule уже включён в tsconfig.json, поэтому JSON импортируется.
// Приводим через unknown: в JSON есть null, которого нет в union-типах.
const rawProjects = projectsJson as unknown as RawProject[];

const isTechnology = (value: unknown): value is Technology =>
  value === "sip" || value === "gazobeton";

const toNumber = (value: unknown): number =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const toText = (value: unknown): string =>
  typeof value === "string" ? value : "";

const toStringArray = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter(
        (item): item is string => typeof item === "string" && item.trim() !== "",
      )
    : [];

// Объект из projects.json -> Project.
function toProject(raw: RawProject): Project {
  const gallery = toStringArray(raw.gallery);
  const technologyIsKnown = isTechnology(raw.technology);

  return {
    id: toNumber(raw.id),
    slug: toText(raw.slug),
    title: toText(raw.title),
    // В JSON technology бывает null. Тип требует "sip" | "gazobeton",
    // поэтому подставляем "sip" как техническое значение по умолчанию,
    // а флаг technologyIsKnown не даёт показывать его пользователю.
    technology: technologyIsKnown ? (raw.technology as Technology) : "sip",
    technologyIsKnown,
    // area = null -> 0; проверка ниже предупредит о проблеме.
    area: toNumber(raw.area),
    floors: toNumber(raw.floors),
    // bedrooms в JSON отсутствует — поле опциональное, оставляем undefined.
    price: toNumber(raw.price),
    shortDescription: toText(raw.shortDescription),
    description: toText(raw.description),
    coverImage: toText(raw.coverImage) || gallery[0] || "",
    gallery,
    floorPlans: toStringArray(raw.floorPlans),
    isPublished: Boolean(raw.isPublished),
    createdAt: toText(raw.createdAt),
  };
}

const mappedProjects: Project[] = rawProjects.map(toProject);

// Лёгкая проверка при загрузке модуля: не бросает исключение, а пишет в
// консоль понятные предупреждения с id/slug проблемного проекта.
function validateProjects(projects: Project[], raw: RawProject[]): void {
  const seenSlugs = new Set<string>();
  const seenIds = new Set<number>();
  const lines: string[] = [];

  const duplicateSlugs: string[] = [];
  const duplicateIds: string[] = [];
  const emptySlug: Project[] = [];
  const emptyTitle: Project[] = [];
  const invalidTech: Project[] = [];
  const badArea: Project[] = [];
  const badPrice: Project[] = [];
  const badFloors: Project[] = [];
  const emptyShort: Project[] = [];
  const emptyDesc: Project[] = [];

  const ref = (project: Project) => project.slug || `#${project.id}`;
  // Список в консоли ограничиваем, чтобы не заваливать вывод сотней слагов.
  const list = (items: Project[]) => {
    const names = items.map(ref);
    const MAX = 15;
    return names.length > MAX
      ? `${names.slice(0, MAX).join(", ")} … и ещё ${names.length - MAX}`
      : names.join(", ");
  };

  projects.forEach((project, index) => {
    if (!project.slug.trim()) {
      emptySlug.push(project);
    } else if (seenSlugs.has(project.slug)) {
      duplicateSlugs.push(project.slug);
    } else {
      seenSlugs.add(project.slug);
    }

    if (seenIds.has(project.id)) {
      duplicateIds.push(String(project.id));
    } else {
      seenIds.add(project.id);
    }

    if (!project.title.trim()) emptyTitle.push(project);
    if (!isTechnology(raw[index]?.technology)) invalidTech.push(project);
    if (project.area <= 0) badArea.push(project);
    if (project.price <= 0) badPrice.push(project);
    if (project.floors <= 0) badFloors.push(project);
    if (!project.shortDescription.trim()) emptyShort.push(project);
    if (!project.description.trim()) emptyDesc.push(project);
  });

  if (duplicateSlugs.length > 0)
    lines.push(`дубликаты slug: ${[...new Set(duplicateSlugs)].join(", ")}`);
  if (duplicateIds.length > 0)
    lines.push(`дубликаты id: ${[...new Set(duplicateIds)].join(", ")}`);
  if (emptySlug.length > 0) lines.push(`пустой slug: ${list(emptySlug)}`);
  if (emptyTitle.length > 0) lines.push(`пустой title: ${list(emptyTitle)}`);
  if (invalidTech.length > 0)
    lines.push(
      `technology не "sip"/"gazobeton" (${invalidTech.length}): ${list(invalidTech)}`,
    );
  if (badArea.length > 0)
    lines.push(`area <= 0 или null (${badArea.length}): ${list(badArea)}`);
  if (badPrice.length > 0)
    lines.push(`price <= 0 или null (${badPrice.length}): ${list(badPrice)}`);
  if (badFloors.length > 0)
    lines.push(`floors <= 0 или null (${badFloors.length}): ${list(badFloors)}`);
  if (emptyShort.length > 0)
    lines.push(
      `пустой shortDescription (${emptyShort.length}): ${list(emptyShort)}`,
    );
  if (emptyDesc.length > 0)
    lines.push(`пустой description (${emptyDesc.length}): ${list(emptyDesc)}`);

  if (projects.length > 0 && projects.every((p) => !p.isPublished)) {
    lines.push(
      `все ${projects.length} проектов с isPublished=false — mock-режим покажет их все (см. fallback в lib/api/projects.ts)`,
    );
  }

  if (lines.length > 0) {
    console.warn(
      `[mock-projects] Проверка projects.json: записей ${projects.length}, замечаний ${lines.length}.`,
    );
    lines.forEach((line) => console.warn(`[mock-projects] - ${line}`));
  }
}

validateProjects(mappedProjects, rawProjects);

// Имя и сигнатура экспорта сохранены — API-слой и компоненты менять не нужно.
export const mockProjects: Project[] = mappedProjects;