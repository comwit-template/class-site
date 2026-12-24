"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { kstDay, resumeLesson } from "@/lib/course";
import { useEnrollments } from "@/services/app/state/enrollments";
import { siteText } from "@/lib/ui-text";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/lib/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { MarkdownViewer } from "@/lib/components/ui/markdown-viewer";
import { sectionMarkdown } from "@/lib/markdown-content";
import { LessonMedia } from "@/services/app/_components/lesson-media";
import { LessonList } from "./lesson-list";
import { QnaPanel } from "./qna-panel";
import { ReviewForm } from "./review-form";
import { LearnSkeleton } from "./skeleton";

export { LearnSkeleton } from "./skeleton";

// 수강 화면. 구성을 바꿔도 저장 흐름은 유지한다(page.ai.md). 휴대폰은 영상이 위에 붙고 그 아래를 차시·자료·질문 탭으로 나눈다.
// 읽는 상태: useEnrollments player(.load(courseId)), error. 액션: saveProgress.
// 현재 레슨 = URL lessonId ?? 이어 볼 차시(resumeLesson). URL 에 레슨이 없으면 router.replace 로 맞춘다.
// 진도 저장: 재생 중 10초마다 + 일시정지·종료(completed)·레슨 전환·탭 숨김(visibilitychange). 결과로 목록 체크·진도율·수료증 링크가 바로 바뀐다.
const SAVE_INTERVAL_MS = 10_000;
const RATES = ["0.75", "1", "1.25", "1.5", "2"] as const;
const TABS = [
  { id: "list", label: "차시" },
  { id: "note", label: "자료" },
  { id: "question", label: "질문" },
] as const;

export default function Learn({
  courseId,
  lessonId,
}: {
  courseId: string;
  lessonId?: string;
}) {
  const router = useRouter();
  const [rate, setRate] = useState("1");
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("list");
  // 방금 끝낸 차시. 하루 도장을 한 번 보여 준다.
  const [stamped, setStamped] = useState<string | null>(null);
  const enrollments = useEnrollments((state) => ({
    player: state.player.load(courseId),
    error: state.error,
    actions: state.actions,
  }));
  const player = enrollments.player.data;
  const lessons = player ? player.sections.flatMap((section) => section.lessons) : [];
  const requestedId =
    lessonId && lessons.some((lesson) => lesson.id === lessonId) ? lessonId : null;
  const resumeId = player ? (resumeLesson(player)?.id ?? null) : null;
  const currentId = requestedId ?? resumeId;
  const index = lessons.findIndex((lesson) => lesson.id === currentId);
  const lesson = index >= 0 ? lessons[index] : null;
  const previous = index > 0 ? lessons[index - 1] : null;
  const next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
  const entry = player?.progress.find((p) => p.lessonId === currentId) ?? null;
  // 완료한 레슨은 처음부터, 아니면 이어서.
  const startAt = entry && !entry.completed ? entry.positionSeconds : 0;

  // URL 에 레슨이 없거나(이어보기) 사라진 레슨이면 실제 레슨 주소로 바꾼다.
  useEffect(() => {
    if (!player || !currentId || currentId === lessonId) return;
    router.replace(`/learn/${courseId}/${currentId}`);
  }, [player, currentId, lessonId, courseId, router]);

  // 저장 스로틀 상태는 ref 로 둔다 — visibilitychange·레슨 전환 cleanup 이 오래된 클로저를 보지 않도록.
  const positionRef = useRef(0);
  const dirtyRef = useRef(false);
  const lastSavedRef = useRef(0);
  const lessonRef = useRef<string | null>(null);
  const actionsRef = useRef(enrollments.actions);
  useEffect(() => {
    actionsRef.current = enrollments.actions;
  }, [enrollments.actions]);
  const save = useCallback((completed = false) => {
    const id = lessonRef.current;
    if (!id) return;
    if (!dirtyRef.current && !completed) return;
    dirtyRef.current = false;
    lastSavedRef.current = Date.now();
    void actionsRef.current
      .saveProgress({
        lessonId: id,
        positionSeconds: positionRef.current,
        completed,
      })
      .then((result) => {
        if (completed && result?.completed) setStamped(id);
      });
  }, []);

  // 레슨이 바뀌면 이전 레슨 위치를 저장하고 ref 를 초기화한다.
  const lessonKey = lesson?.id ?? null;
  useEffect(() => {
    lessonRef.current = lessonKey;
    positionRef.current = 0;
    dirtyRef.current = false;
    lastSavedRef.current = Date.now();
    return () => save();
  }, [lessonKey, save]);

  // 탭을 숨기거나 떠날 때(beforeunload 대신 visibilitychange) 저장.
  useEffect(() => {
    const handler = () => {
      if (document.visibilityState === "hidden") save();
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, [save]);

  const onProgress = (position: number) => {
    positionRef.current = Math.max(positionRef.current, position);
    dirtyRef.current = true;
    if (Date.now() - lastSavedRef.current >= SAVE_INTERVAL_MS) save();
  };
  const onPause = (position: number) => {
    positionRef.current = Math.max(positionRef.current, position);
    dirtyRef.current = true;
    save();
  };
  const onEnded = (position: number) => {
    positionRef.current = Math.max(positionRef.current, position);
    dirtyRef.current = true;
    save(true);
  };

  if (enrollments.player.isError)
    return (
      <main className="app-body wrap pt-10 md:pt-16">
        <h1 className="text-[26px] font-bold tracking-tight">
          아직 신청하지 않은 클래스예요
        </h1>
        <p className="mt-2 text-body text-soft-foreground">
          {enrollments.player.error}
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href={`/courses/${courseId}`}>클래스 보기</Link>
        </Button>
      </main>
    );
  if (enrollments.player.isLoading || !player) return <LearnSkeleton />;

  const done = Boolean(entry?.completed);
  return (
    <main className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_360px] md:items-start md:gap-10 md:pt-8 md:pb-16">
      <div className="contents md:block md:min-w-0">
        {lesson ? (
          <>
            <div className="z-(--z-sticky) bg-background max-md:sticky max-md:top-14">
              <LessonMedia
                key={lesson.id}
                lesson={lesson}
                className="md:rounded-card"
                startAt={startAt}
                playbackRate={Number(rate)}
                onProgress={onProgress}
                onPause={onPause}
                onEnded={onEnded}
              />
            </div>
            <div className="max-md:px-5">
              <div className="mt-4 flex items-start justify-between gap-4 md:mt-6">
                <div className="min-w-0">
                  <h1 className="text-[20px] leading-snug font-bold tracking-tight break-keep md:text-[26px]">
                    {lesson.title}
                  </h1>
                  <p className="mt-1 text-body-sm text-soft-foreground md:text-body">
                    {player.lessonCount}번 가운데 {index + 1}번째 ·{" "}
                    {lesson.durationLabel}
                  </p>
                </div>
                {lesson.video ? (
                  <Select value={rate} onValueChange={setRate}>
                    <SelectTrigger aria-label="재생 속도" className="h-10 shrink-0 rounded-full px-4">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {RATES.map((value) => (
                        <SelectItem key={value} value={value}>
                          {value}배속
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : null}
              </div>
              {enrollments.error ? (
                <p className="mt-2 text-body-sm text-destructive">{enrollments.error}</p>
              ) : null}
              {stamped === lesson.id ? (
                <Stamp certificateId={player.certificateId} />
              ) : null}
            </div>
            <LessonMove
              courseId={courseId}
              previousId={previous?.id ?? null}
              nextId={next?.id ?? null}
              done={done}
              onDone={() => onEnded(0)}
            />
          </>
        ) : (
          <p className="p-5 text-body">차시를 준비하고 있어요.</p>
        )}

        <div
          role="tablist"
          aria-label="수강 메뉴"
          className="mt-4 grid grid-cols-3 border-b border-border md:hidden"
        >
          {TABS.map(({ id, label }) => (
            <Button
              key={id}
              role="tab"
              variant="plain"
              size="none"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                "-mb-px h-12 rounded-none border-b-2 text-body",
                tab === id
                  ? "border-foreground font-bold"
                  : "border-transparent text-soft-foreground",
              )}
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="max-md:px-5">
          {lesson?.content ? (
            <section className={cn("pt-5 md:pt-8", tab !== "note" && "max-md:hidden")}>
              <MarkdownViewer
                value={lesson.content}
                className={cn(sectionMarkdown, "break-keep text-[17px] leading-[1.75]")}
              />
            </section>
          ) : (
            <p className={cn("pt-5 text-body", tab === "note" ? "md:hidden" : "hidden")}>
              이 차시에는 자료가 없어요.
            </p>
          )}
          <div className={cn("pt-6 md:pt-14", tab !== "question" && "max-md:hidden")}>
            <QnaPanel courseId={courseId} lessonId={lesson?.id ?? null} />
            <ReviewForm courseId={courseId} />
          </div>
        </div>
      </div>

      <aside
        className={cn(
          "max-md:px-5 max-md:pt-5 max-md:pb-28 md:sticky md:-mx-2 md:px-2 md:top-[104px] md:max-h-[calc(100dvh-136px)] md:overflow-y-auto",
          tab !== "list" && "max-md:hidden",
        )}
      >
        <Link
          href={`/courses/${player.course.id}`}
          className="text-title-lg break-keep underline-offset-4 hover:underline"
        >
          {player.course.title}
        </Link>
        <div className="mt-3 mb-5 flex items-center gap-3">
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <span
              className="block h-full rounded-full bg-sun transition-[width] duration-slow"
              style={{ width: `${player.progressPercent}%` }}
            />
          </span>
          <span className="text-body-sm font-medium tabular-nums">
            {player.completedLessons} / {player.lessonCount}
          </span>
        </div>
        {player.certificateId ? (
          <Button asChild variant="outline" size="lg" className="mb-5 w-full">
            <Link href={`/account/certificates/${player.certificateId}`}>
              {siteText.pages["certificate"]} 보기
            </Link>
          </Button>
        ) : null}
        <LessonList
          courseId={courseId}
          sections={player.sections}
          progress={player.progress}
          currentId={currentId}
        />
      </aside>
    </main>
  );
}

/** 차시를 끝내면 오늘 날짜로 찍히는 도장. */
function Stamp({ certificateId }: { certificateId: string | null }) {
  const [today] = useState(() => kstDay(Date.now()));
  const [, month, day] = today.split("-").map(Number);
  return (
    <div role="status" className="mt-4 flex items-center gap-4 rounded-card bg-sun-surface p-4">
      <span className="stamp-new grid size-14 shrink-0 -rotate-6 place-items-center rounded-full bg-sun text-[17px] font-extrabold tabular-nums">
        {month}.{day}
      </span>
      <p className="text-body font-medium break-keep">
        {certificateId
          ? "마지막 차시까지 모두 끝냈어요. 수료증이 나왔어요."
          : "오늘 도장을 찍었어요. 내일도 한 차시만 이어 가요."}
      </p>
    </div>
  );
}

/** 이전·다음 차시와 끝냄 표시. 휴대폰에서는 화면 아래에 붙는다. */
function LessonMove({
  courseId,
  previousId,
  nextId,
  done,
  onDone,
}: {
  courseId: string;
  previousId: string | null;
  nextId: string | null;
  done: boolean;
  onDone(): void;
}) {
  const round = "grid size-12 shrink-0 place-items-center rounded-full border border-input";
  return (
    <div className="flex items-center gap-2 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-(--z-appbar) max-md:border-t max-md:border-border max-md:bg-background max-md:px-4 max-md:pt-2.5 max-md:pb-[calc(10px+env(safe-area-inset-bottom))] md:mt-6">
      {previousId ? (
        <Link href={`/learn/${courseId}/${previousId}`} aria-label="이전 차시" className={round}>
          <ChevronLeft className="size-5" />
        </Link>
      ) : (
        <span aria-hidden className={cn(round, "opacity-35")}>
          <ChevronLeft className="size-5" />
        </span>
      )}
      {done && nextId ? (
        <Button
          asChild
          variant="plain"
          size="none"
          className="h-12 flex-1 rounded-full bg-sun px-6 text-[16px] font-bold hover:bg-sun-strong md:max-w-60"
        >
          <Link href={`/learn/${courseId}/${nextId}`}>다음 차시</Link>
        </Button>
      ) : (
        <Button
          variant="plain"
          size="none"
          disabled={done}
          onClick={onDone}
          className={cn(
            "h-12 flex-1 gap-2 rounded-full px-6 text-[16px] font-bold md:max-w-60",
            done ? "bg-muted" : "bg-sun hover:bg-sun-strong",
          )}
        >
          <Check aria-hidden className="size-5" />
          {done ? "모두 끝냈어요" : "이 차시 끝내기"}
        </Button>
      )}
      {nextId ? (
        <Link href={`/learn/${courseId}/${nextId}`} aria-label="다음 차시" className={round}>
          <ChevronRight className="size-5" />
        </Link>
      ) : (
        <span aria-hidden className={cn(round, "opacity-35")}>
          <ChevronRight className="size-5" />
        </span>
      )}
    </div>
  );
}
