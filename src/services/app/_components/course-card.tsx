"use client";
import Link from "next/link";
import type { CourseSummary } from "@/lib/course";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { MinutePie } from "./minute-pie";
import { Photo } from "./photo";
import { SaveButton } from "./save-button";

/** 클래스 카드(홈·목록·찜 공용). 상세 첫 화면은 catalog 모델의 `seed` 가 이 목록 항목으로 그린다. */
export function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <article className="group relative">
      <Photo
        small
        image={course.thumbnail}
        className="aspect-[4/3] w-full rounded-card transition-opacity group-hover:opacity-90"
      />
      <h3 className="mt-3 text-title-md break-keep">
        <Link
          href={`/courses/${course.id}`}
          className="after:absolute after:inset-0"
        >
          {course.title}
        </Link>
      </h3>
      <p className="mt-1.5 flex items-center gap-1 text-body-sm break-keep text-soft-foreground">
        {course.lessonMinutes ? (
          <>
            <MinutePie minutes={course.lessonMinutes} />
            평균 {course.lessonMinutes}분 · 총 {course.lessonCount}차시
          </>
        ) : (
          `총 ${course.lessonCount}차시`
        )}
      </p>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-body font-semibold">
        {course.priceLabel}
        {course.originalPriceLabel ? (
          <s className="text-body-sm font-normal text-muted-foreground">
            {course.originalPriceLabel}
          </s>
        ) : null}
      </p>
      <SaveButton
        courseId={course.id}
        title={course.title}
        className="absolute top-1 right-1"
      />
    </article>
  );
}

/** CourseCard 와 같은 자리·크기의 뼈대. */
export function CourseCardBones() {
  return (
    <div aria-hidden>
      <Skeleton className="aspect-[4/3] w-full rounded-card" />
      <Skeleton className="mt-3 h-6 w-4/5" />
      <Skeleton className="mt-1.5 h-4 w-1/2" />
      <Skeleton className="mt-2 h-5 w-20" />
    </div>
  );
}
export function CourseGridBones({ count = 8 }: { count?: number }) {
  return (
    <ul aria-busy="true" className="course-grid">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <CourseCardBones />
        </li>
      ))}
    </ul>
  );
}
