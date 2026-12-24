"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/** 묶음 목록 Suspense 경계의 fallback. ProductList 와 같은 자리·크기. 순수 UI. */
export function ProductListSkeleton() {
  return (
    <ul
      aria-busy="true"
      className="mt-5 grid gap-x-5 gap-y-10 md:mt-9 md:grid-cols-3"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <li key={index}>
          <Skeleton className="aspect-[3/2] w-full rounded-card" />
          <Skeleton className="mt-4 h-7 w-2/3" />
          <Skeleton className="mt-2 h-5 w-full" />
          <Skeleton className="mt-2 h-5 w-32" />
        </li>
      ))}
    </ul>
  );
}
