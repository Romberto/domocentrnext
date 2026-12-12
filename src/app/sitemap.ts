import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { getAllProjectSlugs, getProjectsPage } from "@/lib/api/projects";
import type { Technology } from "@/lib/projects";
import { catalogPath } from "@/lib/projects-catalog";

export const dynamic = "force-static";

/** URL'ы каталога: /projects/, /projects/page/N/, /projects/technology/x/(page/N/). */
async function catalogEntries(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const scopes: { technology?: Technology }[] = [
    {},
    { technology: "sip" },
    { technology: "gazobeton" },
  ];

  for (const scope of scopes) {
    const { totalPages } = await getProjectsPage({ ...scope, page: 1 });
    for (let page = 1; page <= totalPages; page += 1) {
      entries.push({
        url: `${siteUrl}${catalogPath({ ...scope, page })}`,
        lastModified: new Date(),
        // Первая страница каталога важнее остальных страниц пагинации.
        changeFrequency: page === 1 ? "weekly" : "monthly",
        priority: scope.technology ? 0.7 : page === 1 ? 0.9 : 0.5,
      });
    }
  }

  return entries;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllProjectSlugs();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const projectPages: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${siteUrl}/projects/${slug}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...(await catalogEntries()), ...projectPages];
}

