"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { resumeLesson } from "@/lib/course";
import { useEnrollments, type EnrollmentView } from "@/services/app/state/enrollments";
import { siteText } from "@/lib/ui-text";
import { Pager } from "@/lib/components/ui/pager";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { Button } from "@/lib/components/ui/button";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { MinutePie } from "@/services/app/_components/minute-pie";
import { Photo } from "@/services/app/_components/photo";
import { StampWeek } from "./stamp-week";

// 읽는 상태: useEnrollments list(.suspend({ page })), player(.load — 이어 볼 클래스 하나), stamps(.load).
// 로그인 필요 — 세션이 없으면 API 가 거부하고 .suspend() 가 던져 (app)/account/error.tsx 가 로그인 안내를 그린다.

export function MyCourseList() {
  const enrollments = useEnrollments((state) => ({
    list: state.list.suspend({ page: state.page }),
    page: state.page,
    actions: state.actions,
  }));
  const list = enrollments.list;
  if (list.isError)
    return (
      <p className="mt-8 text-body text-destructive">
        {list.error}{" "}
        <Link href="/login" className="underline">
          {siteText.pages["login"]}
        </Link>
      </p>
    );
  const items = list.data.items;
  if (!items.length)
    return (
      <EmptyState
        className="mt-8"
        title="아직 신청한 클래스가 없어요"
        description="첫 차시는 맛보기로 먼저 볼 수 있어요."
        action={
          <Button asChild size="lg">
            <Link href="/courses">클래스 둘러보기</Link>
          </Button>
        }
      />
    );
  const latest =
    enrollments.page === 1 &&
    items[0].status === "active" &&
    items[0].progressPercent < 100
      ? items[0]
      : null;
  return (
    <>
      <div className="mt-4 grid gap-6 md:mt-8 md:grid-cols-[minmax(0,1fr)_380px] md:gap-10">
        {latest ? <Resume enrollment={latest} /> : null}
        <StampWeek />
      </div>
      <h2 className="mt-12 text-title-lg md:mt-16 md:text-[22px]">
        신청한 클래스 {list.data.total}
      </h2>
      <ul
        aria-busy={list.isFetching}
        className="mt-4 grid gap-x-10 gap-y-5 md:mt-6 md:grid-cols-2 md:gap-y-7"
      >
        {items.map((enrollment) => (
          <li key={enrollment.id}>
            <Row enrollment={enrollment} />
          </li>
        ))}
      </ul>
      <Pager
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(page) => enrollments.actions.setPage(page)}
      />
    </>
  );
}

/** 가장 최근에 듣던 클래스. 다음 차시를 사진과 함께 크게 보여 준다. */
function Resume({ enrollment }: { enrollment: EnrollmentView }) {
  const { courseId } = enrollment;
  const player = useEnrollments((state) => state.player.load(courseId)).data;
  const lesson = player?.course.id === courseId ? resumeLesson(player) : null;
  if (!lesson)
    return <Skeleton className="aspect-[4/3] w-full rounded-card md:aspect-[16/9]" />;
  return (
    <Link
      href={`/learn/${courseId}/${lesson.id}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-card bg-muted md:aspect-[16/9]"
    >
      <Photo eager image={lesson.image} className="absolute inset-0 size-full" />
      <span className="absolute inset-x-0 bottom-0 flex items-end gap-4 bg-linear-to-t from-black/80 via-black/50 to-transparent p-5 pt-20 text-background md:p-7 md:pt-28">
        <span className="min-w-0 flex-1">
          <span className="block text-body-sm md:text-body">{enrollment.courseTitle}</span>
          <span className="mt-0.5 block text-[20px] leading-snug font-bold tracking-tight break-keep md:text-[26px]">
            {lesson.title}
          </span>
          <span className="mt-2 flex items-center gap-1.5 text-body-sm">
            <MinutePie
              minutes={lesson.durationSeconds / 60}
              className="text-foreground"
            />
            {lesson.durationLabel}
          </span>
        </span>
        <span className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-sun px-5 text-[16px] font-bold text-foreground transition-colors group-hover:bg-sun-strong">
          <Play aria-hidden className="size-4 fill-current" />
          이어 보기
        </span>
      </span>
    </Link>
  );
}

function Row({ enrollment }: { enrollment: EnrollmentView }) {
  const finished = enrollment.progressPercent === 100;
  return (
    <div className="flex items-center gap-4">
      <Photo
        small
        image={enrollment.thumbnail}
        className="aspect-[4/3] w-28 shrink-0 rounded-card md:w-40"
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-title-md break-keep md:text-title-lg">
          {enrollment.status === "active" ? (
            <Link
              href={`/learn/${enrollment.courseId}`}
              className="underline-offset-4 hover:underline"
            >
              {enrollment.courseTitle}
            </Link>
          ) : (
            enrollment.courseTitle
          )}
        </h3>
        <span className="mt-2.5 block h-1.5 max-w-72 overflow-hidden rounded-full bg-muted">
          <span
            className="block h-full rounded-full bg-sun"
            style={{ width: `${enrollment.progressPercent}%` }}
          />
        </span>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 text-body-sm text-soft-foreground">
          {finished
            ? "수강 완료"
            : `총 ${enrollment.lessonCount}차시 중 ${enrollment.completedLessons}차시 완료`}
          {enrollment.expiresLabel ? <span>{enrollment.expiresLabel}까지</span> : null}
          {enrollment.certificateId ? (
            <Link
              href={`/account/certificates/${enrollment.certificateId}`}
              className="font-medium text-foreground underline underline-offset-4"
            >
              {siteText.pages["certificate"]}
            </Link>
          ) : null}
        </p>
      </div>
    </div>
  );
}
