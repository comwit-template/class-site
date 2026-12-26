"use client";
import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { sampleCourse } from "@/lib/course-mode";
import { TeacherPhoto } from "@/services/app/_components/teacher-photo";

/** 강사. 누르면 그 강사의 클래스만 모아 본다. 사진과 소개는 관리자 강의 → 강사에서 고친다. */
export function TeacherRow() {
  const teachers = useCatalog((state) => state.instructors.suspend()).data;
  if (!teachers.length && !sampleCourse) return null;
  const width = "w-[148px] md:w-[calc((min(100vw,1304px)-64px-100px)/6)]";
  return (
    <section className="mt-16 md:mt-24">
      <h2 className="wrap text-[22px] font-bold tracking-tight md:text-[28px]">
        함께하는 선생님
      </h2>
      <ul className="rail mt-5 gap-3 md:mt-7 md:gap-5">
        {!teachers.length &&
          Array.from({ length: 6 }, (_, index) => (
            <li aria-hidden key={index} className={width}>
              <TeacherPhoto shape="portrait" />
            </li>
          ))}
        {teachers.map((teacher) => (
          <li key={teacher.id} className={width}>
            <Link href={`/courses?teacher=${teacher.id}`} className="group block">
              <TeacherPhoto shape="portrait" image={teacher.image} />
              <span className="mt-3 block text-title-md underline-offset-4 group-hover:underline">
                {teacher.name}
              </span>
              <span className="mt-0.5 block text-body-sm break-keep text-soft-foreground">
                {teacher.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
