"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/**
 * 상세 라우트 `courses/[id]` 의 Suspense fallback(seed 도 캐시도 없는 첫 진입). state·캐시를 읽지 않는 순수 UI(page.ai.md).
 */
export function CourseDetailSkeleton() {
  return (
    <main aria-busy="true" className="app-body has-bottom-bar">
      <div className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] md:gap-12 md:pt-10">
        <Skeleton className="aspect-[4/3] w-full rounded-none md:aspect-[3/2] md:rounded-card" />
        <div className="max-md:px-5 max-md:pt-5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="mt-3 h-9 w-full" />
          <Skeleton className="mt-3 h-6 w-3/4" />
          <Skeleton className="mt-6 h-20 w-full" />
          <Skeleton className="mt-6 h-[52px] w-full rounded-full" />
        </div>
      </div>
      <DetailBones />
    </main>
  );
}

/** 상세가 목록 시드만 가진 동안 아래쪽 자리를 채우는 뼈대. */
export function DetailBones() {
  return (
    <div aria-hidden className="wrap mt-14">
      <Skeleton className="h-6 w-3/4 max-w-2xl" />
      <Skeleton className="mt-3 h-6 w-1/2 max-w-xl" />
      <Skeleton className="mt-16 h-8 w-48" />
      <Skeleton className="mt-6 h-[360px] w-full rounded-card" />
    </div>
  );
}
