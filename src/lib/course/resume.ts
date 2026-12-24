import type { LessonProgressView, LessonView, SectionView } from "./types";

/** 이어서 볼 차시. 마지막에 보던 차시를 끝냈으면 그다음부터 아직 안 본 차시, 모두 봤으면 마지막에 본 차시다. */
export function resumeLesson({
  sections,
  progress,
  lastLessonId,
}: {
  sections: SectionView[];
  progress: LessonProgressView[];
  lastLessonId: string | null;
}): LessonView | null {
  const lessons = sections.flatMap((section) => section.lessons);
  const done = new Set(
    progress.filter((entry) => entry.completed).map((entry) => entry.lessonId),
  );
  const last = lessons.findIndex((lesson) => lesson.id === lastLessonId);
  if (last < 0) return lessons[0] ?? null;
  return (
    [...lessons.slice(last), ...lessons.slice(0, last)].find(
      (lesson) => !done.has(lesson.id),
    ) ?? lessons[last]
  );
}
