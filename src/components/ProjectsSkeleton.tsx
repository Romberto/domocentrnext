export default function ProjectsSkeleton() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[12px] border border-ink/10 bg-white"
        >
          <div className="h-52 animate-pulse bg-cream" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 animate-pulse rounded bg-cream" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-cream" />
            <div className="h-6 w-2/3 animate-pulse rounded bg-cream" />
          </div>
        </div>
      ))}
    </div>
  );
}
