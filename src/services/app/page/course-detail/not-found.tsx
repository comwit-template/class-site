"use client";

import Link from "next/link";
import { Button } from "@/lib/components/ui/button";

/**
 * 없는 클래스 안내. 상세 query 가 `data === null` 을 돌려줄 때 화면이 그린다 — 잘못된 id, 삭제·비공개 강의,
 * 목록 seed 로 먼저 그렸다가 전체 응답이 null 로 온 경우 모두 여기다(generateMetadata 는 같은 경우를 noindex 로 표시).
 */
export function CourseNotFound() {
  return (
    <main className="app-body wrap pt-10 md:pt-16">
      <h1 className="text-[26px] font-bold tracking-tight">
        찾는 클래스가 없어요
      </h1>
      <p className="mt-2 text-body text-soft-foreground">
        공개가 끝났거나 주소가 바뀌었어요.
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link href="/courses">클래스 둘러보기</Link>
      </Button>
    </main>
  );
}
