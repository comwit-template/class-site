"use client";
import Link from "next/link";
import { anyCourse } from "@/lib/course";
import { useCatalog } from "@/services/app/state/catalog";
import { Photo } from "@/services/app/_components/photo";

/** 완성작 모음. 관리자 상세페이지의 완성작 첫 사진이 나온다. */
export function WorkWall() {
  const list = useCatalog((state) =>
    state.list.suspend({
      filter: anyCourse,
      pageable: { page: 1, limit: 12 },
    }),
  );
  if (!list.data.items.some((course) => course.work)) return null;
  return (
    <section className="mt-16 md:mt-24">
      <h2 className="wrap text-[22px] font-bold tracking-tight md:text-[28px]">
        마치면 이런 게 남아요
      </h2>
      <ul className="rail mt-5 gap-3 md:mt-7 md:gap-5">
        {list.data.items.map((course) =>
          course.work ? (
            <li key={course.id} className="w-[200px] md:w-[268px]">
              <Link href={`/courses/${course.id}`} className="group block">
                <Photo
                  image={course.work}
                  alt={`${course.title} 완성작`}
                  className="aspect-[3/4] w-full rounded-card transition-opacity group-hover:opacity-90"
                />
                <span className="mt-2.5 block text-body font-medium break-keep underline-offset-4 group-hover:underline">
                  {course.title}
                </span>
              </Link>
            </li>
          ) : null,
        )}
      </ul>
    </section>
  );
}
