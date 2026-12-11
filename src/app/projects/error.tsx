"use client";

export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-wood">
        Ошибка
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
        Не удалось загрузить проекты
      </h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
        Попробуйте ещё раз.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 inline-flex h-12 min-h-[44px] items-center justify-center rounded-[10px] bg-wood px-8 text-base font-bold text-white transition-colors hover:bg-wood/90"
      >
        Повторить
      </button>
    </div>
  );
}
