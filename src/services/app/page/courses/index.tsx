"use client";

import type { ReactNode } from "react";

export { CourseList } from "./course-list";
export { CourseListSkeleton } from "./skeleton";

// 화면 셸. 거르는 줄과 목록은 라우트가 `children` 으로 넘기는 Suspense 경계(CourseList) 안에 있다
// (`src/app/(app)/courses/page.tsx`). 경계의 fallback 은 실제 목록과 같은 모양의 CourseListSkeleton 이다.
export default function Courses({ children }: { children: ReactNode }) {
  return <main className="app-body wrap pt-3 md:pt-10">{children}</main>;
}
