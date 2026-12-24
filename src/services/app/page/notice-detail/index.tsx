"use client";

import Link from "next/link";
import { useContent } from "@/services/app/state/content";
import { MarkdownViewer } from "@/lib/components/ui/markdown-viewer";
import { sectionMarkdown } from "@/lib/markdown-content";
import { cn } from "@/lib/utils/cn";
import { siteText, courseText } from "@/lib/ui-text";

export { NoticeDetailSkeleton } from "./skeleton";

// 읽는 상태: useContent notice(.suspend(noticeId)). 공개 화면이라 같은 요청에서 SSR(SEO), 첫 응답 전에는
// 라우트의 NoticeDetailSkeleton, 캐시 없이 받은 오류(없는 공지)는 notices/[id]/error.tsx.
export default function NoticeDetail({ noticeId }: { noticeId: string }) {
  const content = useContent((state) => ({
    notice: state.notice.suspend(noticeId),
  }));
  const query = content.notice;
  const notice = query.data;
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      {query.isError ? (
        <p className="mt-8 text-body text-destructive">{query.error}</p>
      ) : !notice ? (
        <p className="mt-8 text-body text-muted-foreground">{courseText.empty}</p>
      ) : (
        <>
          <h1 className="mt-2 text-[24px] font-bold tracking-tight break-keep md:text-[32px]">{notice.title}</h1>
          <p className="mt-1 text-body-sm text-muted-foreground">
            {notice.publishedLabel ?? notice.createdLabel}
          </p>
          <MarkdownViewer
            value={notice.content}
            className={cn("mt-6 max-w-2xl break-keep text-[17px] leading-[1.8]", sectionMarkdown)}
          />
        </>
      )}
      <p className="mt-8 text-body-sm">
        <Link href="/notices" className="underline">
          {siteText.pages["notices"]}
        </Link>
      </p>
    </main>
  );
}
