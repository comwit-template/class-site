"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { anyCourse } from "@/lib/course";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { useCatalog } from "@/services/app/state/catalog";
import { CourseCard } from "@/services/app/_components/course-card";
import { MinutePicker } from "@/services/app/_components/minute-picker";

const SHOWN = 8;

/** 오늘 낼 수 있는 시간을 고르면 한 차시가 그 안에 끝나는 클래스만 남는다. 거르는 일은 API 가 한다. */
export function TodayCourses() {
  const [minutes, setMinutes] = useState(15);
  const list = useCatalog((state) =>
    state.list.suspend({
      filter: { ...anyCourse, minutes },
      pageable: { page: 1, limit: SHOWN },
    }),
  );
  return (
    <section className="wrap mt-9 md:mt-14">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <h2 className="text-[22px] font-bold tracking-tight md:text-[28px]">
          오늘 몇 분 있어요?
        </h2>
        <MinutePicker value={minutes} onChange={setMinutes} />
      </div>
      {list.data.items.length ? (
        <ul aria-busy={list.isFetching} className="course-grid mt-5 md:mt-7">
          {list.data.items.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState className="mt-6" title="이 시간에 맞는 클래스가 아직 없어요" />
      )}
      {list.data.total > SHOWN || minutes ? (
        <p className="mt-8 text-center md:mt-10">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 py-2 text-body font-semibold underline-offset-4 hover:underline"
          >
            클래스 모두 보기
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      ) : null}
    </section>
  );
}
