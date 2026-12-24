"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/** 목록 Suspense 경계의 fallback. MyCourseList 와 같은 자리·크기로 그린다. 순수 UI(page.ai.md). */
export function MyCourseListSkeleton() {
  return (
    <div aria-busy="true">
      <div className="mt-4 grid gap-6 md:mt-8 md:grid-cols-[minmax(0,1fr)_380px] md:gap-10">
        <Skeleton className="aspect-[4/3] w-full rounded-card md:aspect-[16/9]" />
        <Skeleton className="h-44 w-full rounded-card md:h-full" />
      </div>
      <Skeleton className="mt-12 h-7 w-40" />
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <Skeleton className="h-24 w-full rounded-card" />
        <Skeleton className="h-24 w-full rounded-card" />
      </div>
    </div>
  );
}
