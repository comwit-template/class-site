"use client";

import { useRef, useState } from "react";
import type { CourseDetailContent, CourseSummary } from "@/lib/course";
import { Button } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Photo } from "@/services/app/_components/photo";

/** 대표 사진과 완성작을 옆으로 넘겨 본다. PC 에서는 아래 작은 사진으로 고른다. */
export function CourseGallery({
  course,
  detail,
}: {
  course: CourseSummary;
  detail: CourseDetailContent | null;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = [
    course.thumbnail,
    ...(detail?.works ?? []),
    ...(detail?.scenes.map((scene) => scene.image) ?? []),
  ]
    .filter((image) => image !== null)
    .slice(0, 6);
  return (
    <div className="min-w-0">
      <div className="relative">
        <div
          ref={rail}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:rounded-card"
          onScroll={(event) =>
            setIndex(
              Math.round(
                event.currentTarget.scrollLeft / event.currentTarget.clientWidth,
              ),
            )
          }
        >
          {(photos.length ? photos : [null]).map((image, i) => (
            <Photo
              key={image?.url ?? "empty"}
              image={image}
              eager={i === 0}
              alt={i === 0 ? course.title : ""}
              className="aspect-[4/3] w-full shrink-0 snap-start md:aspect-[3/2]"
            />
          ))}
        </div>
        {photos.length > 1 && (
          <span className="absolute right-4 bottom-4 rounded-full bg-foreground/75 px-3 py-1 text-caption font-medium text-background tabular-nums">
            {index + 1} / {photos.length}
          </span>
        )}
      </div>
      {photos.length > 1 && (
        <div className="mt-3 hidden grid-cols-6 gap-3 md:grid">
          {photos.map((image, i) => (
            <Button
              key={image.url}
              variant="plain"
              size="none"
              aria-label={`사진 ${i + 1}`}
              aria-current={i === index}
              onClick={() =>
                rail.current?.scrollTo({
                  left: i * rail.current.clientWidth,
                  behavior: "instant",
                })
              }
              className={cn(
                "overflow-hidden rounded-[10px]",
                i === index && "ring-2 ring-foreground ring-offset-2",
              )}
            >
              <Photo small image={image} className="aspect-[3/2] w-full" />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
