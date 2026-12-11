import Image from "next/image";
import { ADVANTAGES } from "@/lib/content";

export default function Advantages() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
        <h2 className="max-w-3xl text-3xl font-extrabold text-ink sm:text-4xl">
          Продаём и строим сами, без посредников
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((advantage) => (
            <div key={advantage.number}>
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-wood">
                {advantage.number}
              </p>
              <h3 className="mt-3 text-xl font-extrabold text-ink">
                {advantage.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {advantage.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative h-64 w-full overflow-hidden rounded-[12px] sm:h-80 md:h-[420px]">
            <Image
              src="/images/roof.jpg"
              alt="Схема каркаса кровли дома"
              fill
              sizes="(min-width: 820px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="text-3xl font-extrabold text-ink sm:text-4xl">
              Продуманный конструктив
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Перед стартом вы видите полный проект и смету: материалы, узлы и
              работы прозрачны и согласованы заранее — без скрытых доплат.
            </p>
            <a
              href="#form"
              className="mt-8 inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] border border-wood px-7 text-base font-bold text-wood transition-colors hover:bg-wood hover:text-white"
            >
              Обсудить проект
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
