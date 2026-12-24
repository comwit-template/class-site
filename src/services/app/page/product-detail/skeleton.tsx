"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/** 묶음 상세 라우트 `products/[id]` 의 Suspense fallback(seed 도 캐시도 없는 첫 진입). 순수 UI(page.ai.md). */
export function ProductDetailSkeleton() {
  return (
    <main aria-busy="true" className="app-body has-bottom-bar">
      <div className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] md:gap-12 md:pt-10">
        <Skeleton className="aspect-[4/3] w-full rounded-none md:aspect-[3/2] md:rounded-card" />
        <div className="max-md:px-5 max-md:pt-5">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="mt-3 h-6 w-full" />
          <Skeleton className="mt-6 h-[52px] w-full rounded-full" />
        </div>
      </div>
      <div className="wrap">
        <ProductSectionBones />
      </div>
    </main>
  );
}

/** 목록 시드만 있는 동안(상세 전용 필드가 `undefined`) 그 자리만 채우는 뼈대. CourseDetail 의 것과 같은 규칙. */
export function ProductActionBones() {
  return <Skeleton aria-hidden className="h-[52px] flex-1 rounded-full" />;
}

export function ProductSectionBones() {
  return (
    <div aria-hidden className="mt-14 space-y-3">
      <Skeleton className="h-6 w-3/4 max-w-2xl" />
      <Skeleton className="h-6 w-1/2 max-w-xl" />
      <Skeleton className="mt-10 h-72 w-full rounded-card" />
    </div>
  );
}
