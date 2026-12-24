"use client";

import Link from "next/link";
import { Button } from "@/lib/components/ui/button";

/**
 * 없는 상품 안내. product query 가 `data === null` 을 돌려줄 때 화면이 그린다 — 잘못된 id, 삭제·비공개 상품,
 * 목록 seed 로 먼저 그렸다가 전체 응답이 null 로 온 경우 모두 여기다.
 */
export function ProductNotFound() {
  return (
    <main className="app-body wrap flex flex-col items-start gap-3 pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">찾는 묶음이 없어요</h1>
      <p className="text-body text-soft-foreground">
        공개가 끝났거나 주소가 바뀌었어요.
      </p>
      <Button asChild className="mt-2">
        <Link href="/products">묶음 클래스 보기</Link>
      </Button>
    </main>
  );
}
