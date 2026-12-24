"use client";

import { Suspense, useState } from "react";
import { useCatalog } from "@/services/app/state/catalog";
import { Pager } from "@/lib/components/ui/pager";
import { sectionBox, sectionTitle } from "./works-section";

// 수강평은 상세 본문과 다른 query 라 자기 Suspense 경계 안에서 `.suspend()` 한다 — 본문(detail)을 막지 않는다.
// 수강평이 하나도 없으면 자리를 만들지 않는다.
export function ReviewsSection({ courseId }: { courseId: string }) {
  return (
    <Suspense fallback={null}>
      <ReviewList courseId={courseId} />
    </Suspense>
  );
}

// 읽는 상태: useCatalog reviews(.suspend({ courseId, page })). 페이지는 이 상세 화면 안의 상태이고, 바꾸면 keepPreviousData 로 지금 목록을 유지한다.
function ReviewList({ courseId }: { courseId: string }) {
  const [page, setPage] = useState(1);
  const reviews = useCatalog((state) =>
    state.reviews.suspend({ courseId, page }),
  );
  if (!reviews.data.total) return null;
  return (
    <section id="reviews" className={sectionBox}>
      <div className="wrap">
        <h2 className={sectionTitle}>수강평 {reviews.data.total}</h2>
        <ul aria-busy={reviews.isFetching} className="mt-5 max-w-3xl">
          {reviews.data.items.map((review) => (
            <li key={review.id} className="border-b border-border py-5">
              <p className="flex items-center gap-3 text-body-sm text-soft-foreground">
                <span aria-label={`별점 ${review.rating}점`} className="tracking-widest text-foreground">
                  {"★".repeat(review.rating)}
                </span>
                {review.userName} · {review.createdLabel}
              </p>
              <p className="mt-2 text-[17px] leading-relaxed whitespace-pre-line">
                {review.content}
              </p>
              {review.adminReply ? (
                <p className="mt-3 rounded-card bg-muted p-4 text-body text-soft-foreground">
                  {review.adminReply}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <Pager
          page={reviews.data.page}
          totalPages={reviews.data.totalPages}
          onChange={(next) => setPage(next)}
        />
      </div>
    </section>
  );
}
