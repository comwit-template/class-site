"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { anyCourse } from "@/lib/course";
import { siteText } from "@/lib/ui-text";
import { Button } from "@/lib/components/ui/button";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { useCatalog } from "@/services/app/state/catalog";
import { useSaved } from "@/services/app/state/saved";
import {
  CourseCard,
  CourseGridBones,
} from "@/services/app/_components/course-card";
import { ResumePlayer } from "@/services/app/_components/resume-player";

const subscribe = () => () => {};

// 찜은 이 브라우저에만 있어 서버가 모른다. 브라우저에서 목록을 읽은 뒤 그 클래스만 받아 온다.
export default function Saved() {
  const browser = useSyncExternalStore(subscribe, () => true, () => false);
  const { ids } = useSaved();
  return (
    <main className="app-body wrap pt-4 md:pt-10">
      <h1 className="mb-5 text-[22px] font-bold tracking-tight md:mb-8 md:text-[28px]">
        {siteText.pages.saved}
      </h1>
      {!browser ? (
        <CourseGridBones count={4} />
      ) : ids.length ? (
        <SavedList ids={ids} />
      ) : (
        <EmptyState
          title="아직 찜한 클래스가 없어요"
          description="마음에 드는 클래스의 하트를 누르면 여기에 모여요."
          action={
            <Button asChild size="lg">
              <Link href="/courses">클래스 둘러보기</Link>
            </Button>
          }
        />
      )}
      <ResumePlayer />
    </main>
  );
}

function SavedList({ ids }: { ids: string[] }) {
  const list = useCatalog((state) =>
    state.list.load({
      filter: { ...anyCourse, ids },
      pageable: { page: 1, limit: 100 },
    }),
  );
  if (list.isLoading) return <CourseGridBones count={Math.min(ids.length, 8)} />;
  if (list.isError)
    return <p className="text-body text-destructive">{list.error}</p>;
  return (
    <ul aria-busy={list.isFetching} className="course-grid">
      {list.data.items.map((course) => (
        <li key={course.id}>
          <CourseCard course={course} />
        </li>
      ))}
    </ul>
  );
}
