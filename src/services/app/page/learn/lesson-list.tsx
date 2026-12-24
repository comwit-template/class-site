"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import type { SectionView, LessonProgressView } from "@/services/app/state/enrollments";
import { cn } from "@/lib/utils/cn";
import { Photo } from "@/services/app/_components/photo";

/**
 * 차시 목록. 상태를 읽지 않는 순수 섹션 — 사진, 제목, 길이, 끝냄 표시, 지금 보는 차시.
 * 차시 전환은 Link(`/learn/[courseId]/[lessonId]`)로 하고 저장은 부모(index)가 차시가 바뀔 때 처리한다.
 */
export function LessonList({
  courseId,
  sections,
  progress,
  currentId,
}: {
  courseId: string;
  sections: SectionView[];
  progress: LessonProgressView[];
  currentId: string | null;
}) {
  const completed = new Set(
    progress.filter((entry) => entry.completed).map((entry) => entry.lessonId),
  );
  return (
    <nav aria-label="차시 목록">
      <ol className="grid gap-6">
        {sections.map((section) => (
          <li key={section.id}>
            <h2 className="mb-1.5 text-body font-semibold text-soft-foreground">
              {section.title}
            </h2>
            <ol className="-mx-2 grid gap-0.5">
              {section.lessons.map((lesson) => {
                const current = lesson.id === currentId;
                const done = completed.has(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Link
                      href={`/learn/${courseId}/${lesson.id}`}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-[12px] p-2",
                        current ? "bg-sun-surface" : "hover:bg-muted",
                      )}
                    >
                      <Photo
                        small
                        image={lesson.image}
                        className="h-12 w-[72px] shrink-0 rounded-[8px]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-body break-keep", current && "font-bold")}>
                          {lesson.title}
                        </span>
                        <span className="block text-caption text-soft-foreground">
                          {lesson.durationLabel}
                        </span>
                      </span>
                      {done ? (
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sun">
                          <Check aria-hidden className="size-4 stroke-[2.5]" />
                          <span className="sr-only">끝냄</span>
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </nav>
  );
}
