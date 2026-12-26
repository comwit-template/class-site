"use client";

import Link from "next/link";
import type { CourseSummary, CourseView } from "@/lib/course";
import { Button } from "@/lib/components/ui/button";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { MinutePie } from "@/services/app/_components/minute-pie";
import { sampleCourse } from "@/lib/course-mode";
import { TeacherPhoto } from "@/services/app/_components/teacher-photo";
import { SaveButton } from "@/services/app/_components/save-button";

type Props = { course: CourseSummary; full: CourseView | null };

/** 신청하기 또는 이어 보기. 수강 여부는 전체 응답이 와야 안다. */
function EnrolButton({ course, full }: Props) {
  if (!full) return <Skeleton className="h-[52px] flex-1 rounded-full" />;
  return (
    <Button
      asChild
      variant="plain"
      size="none"
      className="h-[52px] flex-1 rounded-full bg-sun px-6 text-[17px] font-bold hover:bg-sun-strong"
    >
      <Link
        href={
          full.enrollment ? `/learn/${course.id}` : `/checkout/course/${course.id}`
        }
      >
        {full.enrollment
          ? "이어 보기"
          : course.isFree
            ? "무료로 시작하기"
            : "수강 신청하기"}
      </Link>
    </Button>
  );
}

/** 제목, 시간, 가격과 신청. PC 에서는 사진 옆에 붙어 있다. */
export function CourseSummaryPanel({ course, full }: Props) {
  return (
    <div className="max-md:px-5 max-md:pt-5 md:sticky md:top-[104px]">
      <p className="text-body font-medium text-soft-foreground">
        {[course.categoryName, course.levelLabel].filter(Boolean).join(" · ")}
      </p>
      <h1 className="mt-1.5 text-[26px] leading-[1.3] font-bold tracking-tight text-balance break-keep md:text-[32px]">
        {course.title}
      </h1>
      {course.summary ? (
        <p className="mt-2 text-[17px] leading-relaxed break-keep text-soft-foreground">
          {course.summary}
        </p>
      ) : null}
      <dl className="mt-6 grid grid-cols-3 border-y border-border py-4">
        <Fact label="차시당 평균">
          {course.lessonMinutes ? (
            <>
              <MinutePie minutes={course.lessonMinutes} className="size-5" />
              {course.lessonMinutes}분
            </>
          ) : (
            "—"
          )}
        </Fact>
        <Fact label="차시 수">총 {course.lessonCount}차시</Fact>
        <Fact label="총 수업 시간">{course.totalDurationLabel}</Fact>
      </dl>
      {course.instructorName ? (
        <a href="#teacher" className="mt-5 flex w-fit items-center gap-3">
          <TeacherPhoto shape="avatar" image={course.instructorImage} />
          <span className="text-body font-medium underline-offset-4 hover:underline">
            {course.instructorName} 선생님
          </span>
        </a>
      ) : sampleCourse ? (
        <div className="mt-5 flex items-center gap-3">
          <TeacherPhoto shape="avatar" />
          <span className="text-body font-medium">선생님</span>
        </div>
      ) : null}
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 text-[26px] font-bold tracking-tight max-md:hidden">
        {course.priceLabel}
        {course.originalPriceLabel ? (
          <s className="text-body font-normal text-muted-foreground">
            {course.originalPriceLabel}
          </s>
        ) : null}
      </p>
      {course.discountEndsLabel ? (
        <p className="mt-1 text-body-sm text-soft-foreground">
          {course.discountEndsLabel}까지
        </p>
      ) : null}
      <div className="mt-4 flex items-center gap-2 max-md:hidden">
        <EnrolButton course={course} full={full} />
        <SaveButton
          courseId={course.id}
          title={course.title}
          className="size-[52px] border border-input"
        />
      </div>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-body-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 flex items-center gap-1.5 text-[17px] font-semibold">
        {children}
      </dd>
    </div>
  );
}

/** 휴대폰 아래에 붙는 신청 막대. */
export function CourseActionBar({ course, full }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-(--z-appbar) flex items-center gap-3 border-t border-border bg-background px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] md:hidden">
      <SaveButton courseId={course.id} title={course.title} />
      <span className="text-[17px] font-bold whitespace-nowrap">
        {course.priceLabel}
      </span>
      <EnrolButton course={course} full={full} />
    </div>
  );
}
