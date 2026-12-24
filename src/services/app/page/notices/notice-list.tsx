"use client";

import Link from "next/link";
import { useContent } from "@/services/app/state/content";
import { courseText } from "@/lib/ui-text";
import { Pager } from "@/lib/components/ui/pager";
import { EmptyState } from "@/lib/components/ui/empty-state";

// 읽는 상태: useContent notices(.suspend({ page })). 공개 목록이라 SSR(SEO), 돌아오면 캐시로 바로, 페이지 변경은 keepPreviousData 로 지금 목록 유지.

export function NoticeList() {
  const content = useContent((state) => ({
    notices: state.notices.suspend({ page: state.page }),
    actions: state.actions,
  }));
  const list = content.notices;
  return (
    <>
      {list.isError ? (
        <p className="mt-8 text-body text-destructive">{list.error}</p>
      ) : list.data.items.length === 0 ? (
        <EmptyState className="mt-8" title={courseText.empty} />
      ) : (
        <ul
          aria-busy={list.isFetching}
          className="mt-4 max-w-3xl md:mt-8">
          {list.data.items.map((notice) => (
            <li key={notice.id} className="border-b border-border">
              <Link href={`/notices/${notice.id}`} className="flex items-center justify-between gap-6 py-5">
                <span className="text-[17px] font-semibold break-keep md:text-[19px]">
                  {notice.title}
                </span>
                <span className="shrink-0 text-body-sm text-muted-foreground">
                  {notice.publishedLabel ?? notice.createdLabel}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Pager
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(page) => content.actions.setPage(page)}
      />
    </>
  );
}
