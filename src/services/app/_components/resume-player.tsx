"use client";
import Link from "next/link";
import { Play } from "lucide-react";
import { resumeLesson } from "@/lib/course";
import { useEnrollments } from "@/services/app/state/enrollments";
import { useUser } from "@/services/app/state/user";
import { Photo } from "./photo";
import { VisitorOnly } from "./visitor-only";

/** 듣던 클래스가 있으면 아래에 떠서 다음 차시로 바로 보낸다. 로그인하지 않았거나 다 들었으면 나오지 않는다. */
export function ResumePlayer() {
  const me = useUser((state) => state.me.data);
  return me ? (
    <VisitorOnly>
      <Latest />
    </VisitorOnly>
  ) : null;
}

function Latest() {
  const list = useEnrollments((state) => state.list.load({ page: 1 }));
  const latest = list.data.items[0];
  return latest && latest.progressPercent < 100 ? (
    <Bar courseId={latest.courseId} />
  ) : null;
}

function Bar({ courseId }: { courseId: string }) {
  const player = useEnrollments((state) => state.player.load(courseId)).data;
  const lesson = player?.course.id === courseId ? resumeLesson(player) : null;
  if (!player || !lesson) return null;
  return (
    <Link
      href={`/learn/${courseId}/${lesson.id}`}
      className="fixed inset-x-3 bottom-[calc(var(--bottom-nav-height)+10px+env(safe-area-inset-bottom))] z-(--z-sticky) flex items-center gap-3 overflow-hidden rounded-card bg-foreground p-2 pr-3 text-background shadow-lg md:inset-x-auto md:right-8 md:bottom-8 md:w-[380px]"
    >
      <Photo small image={lesson.image} className="h-12 w-[72px] shrink-0 rounded-[8px]" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-label font-semibold">{lesson.title}</span>
        <span className="block truncate text-caption opacity-80">
          {player.course.title}
        </span>
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun text-foreground">
        <Play aria-hidden className="size-[18px] translate-x-px fill-current" />
        <span className="sr-only">이어 보기</span>
      </span>
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-[3px] bg-sun"
        style={{ width: `${player.progressPercent}%` }}
      />
    </Link>
  );
}
