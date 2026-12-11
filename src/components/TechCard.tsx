import Image from "next/image";
import type { Tech } from "@/lib/content";

export default function TechCard({ tech }: { tech: Tech }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[12px] border border-ink/10 bg-white">
      <div className="relative h-56 w-full overflow-hidden sm:h-64">
        <Image
          src={tech.image}
          alt={tech.imageAlt}
          fill
          sizes="(min-width: 820px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-extrabold text-ink">{tech.title}</h3>
        <p className="mt-3 text-lg font-medium text-muted">{tech.description}</p>

        <ul className="mt-5 space-y-2.5 text-base text-ink">
          {tech.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-wood"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-2xl font-extrabold text-wood">{tech.price}</p>

        <a
          href="#form"
          className="mt-6 inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] bg-wood px-6 text-base font-bold text-white transition-colors hover:bg-wood/90"
        >
          {tech.cta}
        </a>
      </div>
    </article>
  );
}
