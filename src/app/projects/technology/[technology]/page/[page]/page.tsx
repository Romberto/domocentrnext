import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsPageView from "@/components/ProjectsPageView";
import { getProjectsPage } from "@/lib/api/projects";
import { catalogMetadata, isTechnology } from "@/lib/projects-catalog";

type Props = { params: Promise<{ technology: string; page: string }> };

function parsePage(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : null;
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<
  { technology: string; page: string }[]
> {
  const params: { technology: string; page: string }[] = [];

  for (const technology of ["sip", "gazobeton"] as const) {
    const { totalPages } = await getProjectsPage({ technology, page: 1 });
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ technology, page: String(page) });
    }
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { technology, page } = await params;
  const parsed = parsePage(page);
  if (!isTechnology(technology) || parsed === null) {
    return catalogMetadata({ page: 1 });
  }

  const { totalPages } = await getProjectsPage({ technology, page: parsed });
  return catalogMetadata({ technology, page: parsed }, totalPages);
}

export default async function TechnologyProjectsNumberedPage({
  params,
}: Props) {
  const { technology, page } = await params;
  const parsed = parsePage(page);

  if (!isTechnology(technology) || parsed === null) notFound();

  const result = await getProjectsPage({ technology, page: parsed });
  if (parsed !== result.page) notFound();

  return <ProjectsPageView technology={technology} page={parsed} />;
}