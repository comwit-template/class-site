"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { siteText } from "@/lib/ui-text";

export { MyCourseList } from "./my-course-list";
export { MyCourseListSkeleton } from "./skeleton";

// 화면 셸: 제목처럼 데이터가 없는 부분만 둔다(정적 셸에 들어가 바로 뜬다). 데이터가 들어가는 목록은
// 라우트가 children 으로 넘기는 Suspense 경계(MyCourseList, fallback MyCourseListSkeleton)에 있다 — Courses 와 같은 구조.
export default function MyCourses({ children }: { children: ReactNode }) {
  return (
    <main className="app-body wrap pt-4 md:pt-10">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
          {siteText.pages["my-courses"]}
        </h1>
        <nav aria-label="내 메뉴" className="flex gap-4 text-body-sm font-medium">
          <Link href="/account/orders" className="py-2 underline-offset-4 hover:underline">
            {siteText.pages.orders}
          </Link>
          <Link href="/account/products" className="py-2 underline-offset-4 hover:underline">
            {siteText.pages["my-products"]}
          </Link>
        </nav>
      </div>
      {children}
    </main>
  );
}
