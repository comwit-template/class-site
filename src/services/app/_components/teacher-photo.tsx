"use client";

import { sampleCourse } from "@/lib/course-mode";
import type { ImageAsset } from "@/lib/image";
import { cn } from "@/lib/utils/cn";
import { Photo } from "./photo";

/** 강사 정보가 없는 견본에도 원래 사진 비율만 남긴다. */
export function TeacherPhoto({
  image,
  shape,
  alt = "",
}: {
  image?: ImageAsset | null;
  shape: "portrait" | "avatar" | "work";
  alt?: string;
}) {
  const size = {
    portrait: "aspect-[4/5] w-full rounded-card",
    avatar: "size-11 rounded-full",
    work: "aspect-[3/2] w-full md:rounded-card",
  }[shape];

  if (!image) {
    if (!sampleCourse) return null;
    return (
      <div
        aria-hidden
        className={cn(
          size,
          "border border-border bg-muted/50",
          "bg-[linear-gradient(to_bottom_right,transparent_calc(50%-0.5px),var(--border)_50%,transparent_calc(50%+0.5px))]",
        )}
      />
    );
  }

  return (
    <Photo
      image={image}
      alt={alt}
      small={shape !== "work"}
      className={cn(
        size,
        shape !== "work" && "object-[50%_0%]",
        shape === "portrait" && "transition-opacity group-hover:opacity-90",
      )}
    />
  );
}
