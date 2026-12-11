import { TECHNOLOGIES } from "@/lib/content";
import TechCard from "@/components/TechCard";

export default function Technologies() {
  return (
    <section id="types" className="bg-cream">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
            Выберите материал под ваш бюджет и образ жизни
          </h2>
          <p className="mt-4 text-lg text-muted">
            Два проверенных материала — поможем выбрать тот, что подходит именно
            под вашу задачу и участок.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {TECHNOLOGIES.map((tech) => (
            <TechCard key={tech.id} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
}
