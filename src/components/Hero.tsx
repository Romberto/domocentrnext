import Image from "next/image";
import { HERO_STATS } from "@/lib/content";

export default function Hero() {
  return (
    <section className="bg-[#1f2a24] text-white">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-14 md:py-[88px] lg:px-8">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-wood" aria-hidden="true" />
            СИП-панели · Газобетон · Под ключ
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Построим дом вашей мечты по вашему проекту
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Cтроим дома из СИП-панелей и газобетона. Один
            подрядчик: от проекта до ключей, цена и сроки закреплены в договоре.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#form"
              className="inline-flex h-12 min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] bg-wood px-7 text-base font-bold text-white transition-colors hover:bg-wood/90 focus-visible:outline-white"
            >
              Получить расчёт за 1 день
            </a>
            <a
              href="#types"
              className="inline-flex h-12 min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] border border-white/40 px-7 text-base font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-white"
            >
              Сравнить технологии
            </a>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <li key={stat.label}>
                <p className="text-2xl font-extrabold sm:text-[26px]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-64 w-full overflow-hidden rounded-[12px] sm:h-96 md:h-[540px]">
          <Image
            src="/images/hero.jpg"
            alt="Готовый дом, построенный компанией Домоцентр"
            fill
            priority
            sizes="(min-width: 820px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
