"use client";
import type { ComponentProps } from "react";
import { PlayCircle } from "lucide-react";
import type { LessonView } from "@/lib/course";
import { sampleCourse } from "@/lib/course-mode";
import { cn } from "@/lib/utils/cn";
import { LessonPlayer } from "@/services/app/page/learn/lesson-player";
import { Photo } from "./photo";

/** 차시 영상. 주소가 아직 없으면 그 차시의 사진과 안내를 같은 자리에 둔다. */
export function LessonMedia({
  lesson,
  className,
  ...player
}: { lesson: LessonView; className?: string } & Omit<
  ComponentProps<typeof LessonPlayer>,
  "video" | "className"
>) {
  if (lesson.video)
    return (
      <div className={cn("overflow-hidden", className)}>
        <LessonPlayer video={lesson.video} {...player} />
      </div>
    );
  return (
    <div className={cn("relative aspect-video overflow-hidden", className)}>
      <Photo image={lesson.image} className="absolute inset-0 size-full" />
      <p className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-foreground/80 px-4 py-3 text-body font-medium text-background">
        <PlayCircle aria-hidden className="size-5 shrink-0 text-sun" />
        {sampleCourse ? "내 영상을 넣으면 여기서 재생돼요" : "영상을 준비하고 있어요"}
      </p>
    </div>
  );
}
