import ProjectsSkeleton from "@/components/ProjectsSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
      <ProjectsSkeleton />
    </div>
  );
}
