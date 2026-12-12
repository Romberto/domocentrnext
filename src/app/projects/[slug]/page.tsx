import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectGallery from "@/components/ProjectGallery";
import FloorPlans from "@/components/FloorPlans";
import ProjectCard from "@/components/ProjectCard";
import JsonLd from "@/components/JsonLd";
import MessengerLinks from "@/components/MessengerLinks";
import { CONTACTS } from "@/lib/content";
import { siteUrl, siteLocale } from "@/lib/site";
import { absoluteImage, formatPriceOrRequest, getProjectSpecs } from "@/lib/projects";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getProjects,
} from "@/lib/api/projects";

// При output: 'export' все страницы генерируются на этапе сборки.
// dynamicParams: false — slug'и вне generateStaticParams отдают 404.
export const dynamicParams = false;

// ISR (каждые 10 минут) — актуально после перехода на серверный режим
// (удаление output: 'export'); при статическом экспорте игнорируется.
export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();

  if (slugs.length > 0) {
    return slugs.map((slug) => ({ slug }));
  }

  // output: 'export' требует хотя бы один сгенерированный маршрут.
  // Если опубликованных проектов нет, генерируем служебный путь —
  // страница вызовет notFound(), и сборка не упадёт.
  return [{ slug: "__unpublished__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Проект не найден" };

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "website",
      locale: siteLocale,
      url: `${siteUrl}/projects/${project.slug}`,
      title: project.title,
      description: project.shortDescription,
      images: [{ url: absoluteImage(project.coverImage), alt: project.title }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const specs = getProjectSpecs(project);
  const gallery = [project.coverImage, ...project.gallery];

  const other = (await getProjects({ technology: project.technology }))
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: project.title,
    description: project.shortDescription,
    image: [project.coverImage, ...project.gallery].map(absoluteImage),
    url: `${siteUrl}/projects/${project.slug}`,
    brand: { "@id": `${siteUrl}/#organization` },
    // Offer добавляем только при известной цене (в части данных price = null).
    ...(project.price > 0
      ? {
          offers: {
            "@type": "Offer",
            price: project.price,
            priceCurrency: "RUB",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/projects/${project.slug}`,
          },
        }
      : {}),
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
                { label: "Наши проекты", href: "/projects" },
                { label: project.title },
              ]}
            />

            <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
              <ProjectGallery images={gallery} title={project.title} />

              <div>
                <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-4 text-lg text-muted">
                  {project.shortDescription}
                </p>

                <dl className="mt-6 overflow-hidden rounded-[12px] border border-ink/10 bg-white">
                  {specs.map((spec) => (
                    <div
                      key={spec.name}
                      className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-3 last:border-b-0"
                    >
                      <dt className="text-sm text-muted">{spec.name}</dt>
                      <dd className="text-base font-bold text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-3xl font-extrabold text-wood">
                  {formatPriceOrRequest(project.price)}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/#form"
                    className="inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] bg-wood px-7 text-base font-bold text-white transition-colors hover:bg-wood/90"
                  >
                    Получить расчёт
                  </Link>
                  <a
                    href={CONTACTS.phoneHref}
                    className="inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] border border-wood px-7 text-base font-bold text-wood transition-colors hover:bg-wood hover:text-white"
                  >
                    {CONTACTS.phone}
                  </a>
                  <MessengerLinks size={24} className="gap-2" />
                </div>
              </div>
            </div>

            <div className="mt-12 max-w-3xl">
              <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
                О проекте
              </h2>
              <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink">
                {project.description}
              </p>
            </div>

            {project.floorPlans.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
                  Планировка
                </h2>
                <FloorPlans images={project.floorPlans} title={project.title} />
              </div>
            )}
          </div>
        </section>

        {other.length > 0 && (
          <section className="bg-white">
            <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
              <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
                Другие проекты
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {other.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <JsonLd data={jsonLd} />
    </>
  );
}
