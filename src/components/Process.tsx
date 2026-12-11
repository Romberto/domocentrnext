import { PROCESS_STEPS } from "@/lib/content";

export default function Process() {
  return (
    <section className="bg-cream">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
        <h2 className="max-w-3xl text-3xl font-extrabold text-ink sm:text-4xl">
          От заявки до ключей: 5 понятных шагов
        </h2>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-[12px] border border-ink/10 bg-white p-6"
            >
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-wood">
                {step.number}
              </p>
              <h3 className="mt-3 text-lg font-extrabold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
