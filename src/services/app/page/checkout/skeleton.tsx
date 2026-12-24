"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";
import { siteText } from "@/lib/ui-text";

/** 신청 화면 견적 자리의 뼈대. 라우트 fallback(CheckoutSkeleton)과 견적을 처음 받는 동안 같은 모양으로 쓴다. 순수 UI. */
export function CheckoutBodyBones() {
  return (
    <div
      aria-busy="true"
      className="mt-6 grid items-start gap-8 md:mt-9 md:grid-cols-[minmax(0,1fr)_400px] md:gap-16"
    >
      <div>
        <Skeleton className="aspect-[3/2] w-full rounded-card" />
        <Skeleton className="mt-4 h-8 w-2/3" />
      </div>
      <div>
        <Skeleton className="h-24 w-full" />
        <Skeleton className="mt-6 h-[52px] w-full rounded-full" />
      </div>
    </div>
  );
}

export function CheckoutSkeleton() {
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {siteText.pages["checkout"]}
      </h1>
      <CheckoutBodyBones />
    </main>
  );
}
