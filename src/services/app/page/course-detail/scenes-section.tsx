"use client";

import type { CourseDetailContent } from "@/lib/course";
import { cn } from "@/lib/utils/cn";
import { Photo } from "@/services/app/_components/photo";
import { sectionBox, sectionTitle } from "./works-section";

/** 과정 장면. 실제 순서라서 번호를 붙인다. */
export function ScenesSection({
  scenes,
}: {
  scenes: CourseDetailContent["scenes"];
}) {
  if (!scenes.length) return null;
  return (
    <section id="scenes" className={sectionBox}>
      <h2 className={cn("wrap", sectionTitle)}>이렇게 함께해요</h2>
      <ol className="mt-5 grid gap-y-9 md:wrap md:mt-8 md:grid-cols-2 md:gap-x-5 md:gap-y-14">
        {scenes.map((scene, i) => (
          <li key={`${scene.image.url}-${i}`}>
            <Photo
              image={scene.image}
              className="aspect-[3/2] w-full md:rounded-card"
            />
            <div className="mt-4 flex gap-3 max-md:px-5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sun text-label font-bold tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[18px] leading-7 font-bold break-keep md:text-[20px]">
                  {scene.title}
                </h3>
                {scene.text ? (
                  <p className="mt-0.5 text-body break-keep text-soft-foreground md:text-[17px]">
                    {scene.text}
                  </p>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
