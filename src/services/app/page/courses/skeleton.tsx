"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";
import { CourseGridBones } from "@/services/app/_components/course-card";

/** 목록 Suspense 경계의 fallback. CourseList 와 같은 자리·크기로 그린다. 순수 UI(page.ai.md). */
export function CourseListSkeleton() {
  return (
    <div aria-busy="true">
      <Skeleton className="mb-4 h-11 w-full rounded-full lg:hidden" />
      <Skeleton className="mb-5 h-9 w-32 max-md:hidden" />
      <Skeleton className="h-11 w-full" />
      <Skeleton className="mt-4 mb-5 h-11 w-full max-w-md rounded-full md:mt-6 md:mb-8" />
      <CourseGridBones />
    </div>
  );
}
