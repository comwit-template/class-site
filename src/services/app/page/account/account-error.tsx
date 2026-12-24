"use client";

import Link from "next/link";
import { siteText } from "@/lib/ui-text";
import { Button } from "@/lib/components/ui/button";
import { useUser } from "@/services/app/state/user";

/**
 * 내 클래스 화면들의 오류 경계 본문(`src/app/(app)/account/error.tsx`). 목록·상세가 `.suspend()` 로 읽으므로
 * 캐시 없이 받은 오류(비로그인 거부 등)는 여기로 온다. 캐시가 있는 화면의 백그라운드 오류는 각 화면이 isError 로 그린다.
 */
export function AccountError({ error }: { error: Error }) {
  const me = useUser((state) => state.me.data);
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {me ? "잠시 문제가 생겼어요" : "로그인하면 이어서 들을 수 있어요"}
      </h1>
      <p className="mt-2 text-body break-keep text-soft-foreground">
        {me ? error.message : "신청한 클래스와 하루 도장이 여기에 모여요."}
      </p>
      <div className="mt-6 flex gap-2">
        {me ? null : (
          <Button asChild size="lg">
            <Link href="/login">{siteText.pages.login}</Link>
          </Button>
        )}
        <Button asChild size="lg" variant="outline">
          <Link href="/courses">클래스 둘러보기</Link>
        </Button>
      </div>
    </main>
  );
}
