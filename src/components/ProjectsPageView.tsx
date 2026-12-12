import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import JsonLd from "@/components/JsonLd";
import { getProjectsPage } from "@/lib/api/projects";
import { siteUrl } from "@/lib/site";
import { TECHNOLOGY_LABELS } from "@/lib/projects";
import { catalogHeading, catalogTitle, type CatalogParams } from "@/lib/projects-catalog";

/**
 * Общая разметка страницы каталога: её используют статические маршруты
 * /projects/, /projects/page/[page]/ и /projects/technology/[technology]/(page/N/).
 * Данные приходят только из lib/api/projects.ts.
 */
export default async function ProjectsPageView({
  technology,
  page,
}: CatalogParams) {
  const {
    items,
    total,
    page: currentPage,
    totalPages,
    pageSize,
  } = await getProjectsPage({ technology, page });

  const current: CatalogParams = { technology, page: currentPage };
  const offset = (currentPage - 1) * pageSize;
  const technologyLabel = technology ? TECHNOLOGY_LABELS[technology] : undefined;

  // ItemList текущей страницы: позиции продолжают нумерацию прошлых страниц.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: catalogTitle(current),
    numberOfItems: total,
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: offset + index + 1,
      name: project.title,
      url: `${siteUrl}/projects/${project.slug}`,
    })),
  };

  return (
    <>
      <Header />
      <main>
        <section className="bg-cream">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
            <Breadcrumbs
              items={
                technology
                  ? [
                      { label: "Главная", href: "/" },
                      { label: "Наши проекты", href: "/projects/" },
                      { label: technologyLabel ?? "" },
                    ]
                  : [
                      { label: "Главная", href: "/" },
                      { label: "Наши проекты" },
                    ]
              }
            />

            <h1 className="mt-6 text-3xl font-extrabold text-ink sm:text-4xl">
              {catalogHeading(technology)}
              {currentPage > 1 && (
                <span className="text-muted"> — страница {currentPage}</span>
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              {technology
                ? "Готовые проекты, которые мы строим под ключ в Саратове и области. Выберите планировку — или соберём проект под вашу задачу."
                : "Готовые проекты домов из СИП-панелей и газобетона. Выберите материал и планировку — или соберём проект под вашу задачу."}
            </p>

            <ProjectsCatalog
              projects={items}
              total={total}
              technology={technology}
              page={currentPage}
              totalPages={totalPages}
            />

            <section className="mt-16 rounded-[12px] bg-forest px-6 py-10 text-center text-white sm:px-12 sm:py-14">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Не нашли подходящий проект?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-lg text-white/80">
                Рассчитаем ваш дом по индивидуальному проекту за 1 день.
              </p>
              <Link
                href="/#form"
                className="mt-8 inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] bg-wood px-8 text-base font-bold text-white transition-colors hover:bg-wood/90"
              >
                Получить расчёт
              </Link>
            </section>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={jsonLd} />
    </>
  );
}