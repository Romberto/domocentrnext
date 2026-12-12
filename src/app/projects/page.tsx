import type { Metadata } from "next";
import ProjectsPageView from "@/components/ProjectsPageView";
import { catalogMetadata } from "@/lib/projects-catalog";

// Страница 1 каталога — без номера в URL: /projects/
export const metadata: Metadata = catalogMetadata({ page: 1 });

export default function ProjectsPage() {
  return <ProjectsPageView technology={undefined} page={1} />;
}