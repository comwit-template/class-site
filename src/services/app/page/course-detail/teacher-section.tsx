"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CourseView } from "@/lib/course";
import { sampleCourse } from "@/lib/course-mode";
import { TeacherPhoto } from "@/services/app/_components/teacher-photo";
import { sectionBox, sectionTitle } from "./works-section";

/** 강사 이야기. 작업하는 모습을 크게 놓고 글은 짧게 둔다. */
export function TeacherSection({ course }: { course: CourseView }) {
  const teacher = course.instructor;
  if (!teacher) {
    if (!sampleCourse) return null;
    return (
      <section id="teacher" className={sectionBox}>
        <div className="mx-auto max-w-[690px]">
          <h2 className={`${sectionTitle} mb-5 max-md:px-5`}>선생님</h2>
          <TeacherPhoto shape="work" />
        </div>
      </section>
    );
  }
  const image = teacher.workImage ?? teacher.image;
  return (
    <section id="teacher" className={sectionBox}>
      <div className={image || sampleCourse ? "items-center gap-14 md:wrap md:grid md:grid-cols-[1.4fr_1fr]" : "md:wrap"}>
        <TeacherPhoto shape="work" image={image} alt={`${teacher.name} 선생님`} />
        <div className="max-md:px-5 max-md:pt-6">
          <h2 className={sectionTitle}>{teacher.name} 선생님</h2>
          {teacher.title ? (
            <p className="mt-1.5 text-[17px] font-medium">{teacher.title}</p>
          ) : null}
          {teacher.bio ? (
            <p className="mt-4 text-[17px] leading-[1.75] break-keep whitespace-pre-line text-soft-foreground">
              {teacher.bio}
            </p>
          ) : null}
          <Link
            href={`/courses?teacher=${teacher.id}`}
            className="mt-5 inline-flex items-center gap-1.5 py-2 text-body font-semibold underline-offset-4 hover:underline"
          >
            {teacher.name} 선생님의 클래스
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
