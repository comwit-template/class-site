"use client";

import { Suspense } from "react";
import { CourseGridBones } from "@/services/app/_components/course-card";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { ResumePlayer } from "@/services/app/_components/resume-player";
import { BannerRail } from "./banner-rail";
import { BundleSection } from "./bundle-section";
import { CategoryRow } from "./category-row";
import { TeacherRow } from "./teacher-row";
import { TodayCourses } from "./today-courses";
import { WorkWall } from "./work-wall";

// 배너 → 분야 → 오늘 시간에 맞는 클래스가 첫 화면에 이어진다. 그 아래는 완성작, 강사, 묶음.
// 섹션마다 자기 데이터를 `.suspend()` 로 읽고, 내용이 없으면 자리를 남기지 않는다.
export default function Home() {
  return (
    <main className="app-body">
      <Suspense fallback={<FirstScreenBones />}>
        <BannerRail />
        <CategoryRow />
        <TodayCourses />
      </Suspense>
      <Suspense fallback={null}>
        <WorkWall />
        <TeacherRow />
        <BundleSection />
      </Suspense>
      <ResumePlayer />
    </main>
  );
}

function FirstScreenBones() {
  return (
    <div aria-busy="true" className="wrap pt-1 md:pt-6">
      <Skeleton className="h-[300px] w-full rounded-card md:h-[360px]" />
      <Skeleton className="mt-6 h-16 w-full rounded-card" />
      <Skeleton className="mt-10 mb-6 h-9 w-64" />
      <CourseGridBones count={4} />
    </div>
  );
}
