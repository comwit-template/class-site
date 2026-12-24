"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/** 수강 화면 라우트의 Suspense fallback·첫 로딩 뼈대. 영상 + 차시 목록과 같은 자리를 잡는다. 순수 UI. */
export function LearnSkeleton() {
  return (
    <main
      aria-busy="true"
      className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_360px] md:gap-10 md:pt-8 md:pb-16"
    >
      <div>
        <Skeleton className="aspect-video w-full rounded-none md:rounded-card" />
        <Skeleton className="mt-5 h-8 w-2/3 max-md:mx-5" />
        <Skeleton className="mt-3 h-5 w-1/3 max-md:mx-5" />
      </div>
      <div className="grid content-start gap-3 max-md:px-5 max-md:pt-8">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </div>
    </main>
  );
}
