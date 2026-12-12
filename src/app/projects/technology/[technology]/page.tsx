import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsPageView from "@/components/ProjectsPageView";
import { getProjectsPage } from "@/lib/api/projects";
import { catalogMetadata, isTechnology } from "@/lib/projects-catalog";

type Props = { params: Promise<{ technology: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { technology: string }[] {
  return [{ technology: "sip" }, { technology: "gazobeton" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { technology } = await params;
  if (!isTechnology(technology)) return catalogMetadata({ page: 1 });

  const { totalPages } = await getProjectsPage({ technology, page: 1 });
  return catalogMetadata({ technology, page: 1 }, totalPages);
}

export default async function TechnologyProjectsPage({ params }: Props) {
  const { technology } = await params;
  if (!isTechnology(technology)) notFound();

  return <ProjectsPageView technology={technology} page={1} />;
}