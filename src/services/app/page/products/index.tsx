"use client";

import type { ReactNode } from "react";
import { siteText } from "@/lib/ui-text";

export { ProductList } from "./product-list";
export { ProductListSkeleton } from "./skeleton";

// 화면 셸: 제목처럼 데이터가 없는 부분만 둔다(정적 셸에 들어가 바로 뜬다). 데이터가 들어가는 필터·목록은
// 라우트가 children 으로 넘기는 Suspense 경계(ProductList, fallback ProductListSkeleton)에 있다 — Courses 와 같은 구조.
export default function Products({ children }: { children: ReactNode }) {
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {siteText.pages["products"]}
      </h1>
      {children}
    </main>
  );
}
