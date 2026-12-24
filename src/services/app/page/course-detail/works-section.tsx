"use client";

import type { CourseDetailContent } from "@/lib/course";
import { cn } from "@/lib/utils/cn";
import { Photo } from "@/services/app/_components/photo";

export const sectionTitle =
  "text-[22px] leading-tight font-bold tracking-tight break-keep md:text-[30px]";
export const sectionBox =
  "scroll-mt-[112px] pt-14 md:scroll-mt-[120px] md:pt-24";

/** 완성작. 세로 사진과 가로 사진의 높이를 맞춰 나란히 놓는다. */
export function WorksSection({
  works,
  title,
}: {
  works: CourseDetailContent["works"];
  title: string;
}) {
  if (!works.length) return null;
  return (
    <section id="works" className={sectionBox}>
      <h2 className={cn("wrap", sectionTitle)}>이런 걸 만들어요</h2>
      <div className="rail mt-5 gap-3 md:mt-8 md:gap-5">
        {works.map((image) => (
          <Photo
            key={image.url}
            image={image}
            alt={`${title} 완성작`}
            className="h-[360px] w-auto max-w-[82vw] rounded-card md:h-[560px] md:max-w-none"
          />
        ))}
      </div>
    </section>
  );
}
