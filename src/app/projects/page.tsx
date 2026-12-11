import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import ProjectsSkeleton from "@/components/ProjectsSkeleton";
import JsonLd from "@/components/JsonLd";
import { getProjects } from "@/lib/api/projects";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Наши проекты",
  description:
    "Каталог проектов домов из СИП-панелей и газобетона под ключ в Саратове. Выберите материал и планировку или закажите индивидуальный проект.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Проекты домов",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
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
              items={[
                { label: "Главная", href: "/" },
                { label: "Наши проекты" },
              ]}
            />

            <h1 className="mt-6 text-3xl font-extrabold text-ink sm:text-4xl">
              Наши проекты
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Готовые проекты домов из СИП-панелей и газобетона. Выберите
              материал и планировку — или соберём проект под вашу задачу.
            </p>

            <Suspense fallback={<ProjectsSkeleton />}>
              <ProjectsCatalog projects={projects} />
            </Suspense>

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
