"use client";

import { keepPreviousKey } from "@/lib/state";
import { useParams } from "next/navigation";
import { useCatalog } from "@/services/app/state/catalog";
import { Button } from "@/lib/components/ui/button";
import { useVisitorRefresh } from "@/services/app/_components/visitor-only";
import { CourseNotFound } from "./not-found";
import { CourseGallery } from "./gallery";
import { CourseSummaryPanel, CourseActionBar } from "./summary-panel";
import { SectionTabs } from "./section-tabs";
import { WorksSection } from "./works-section";
import { ScenesSection } from "./scenes-section";
import { SuppliesSection } from "./supplies-section";
import { CurriculumSection } from "./curriculum-section";
import { TeacherSection } from "./teacher-section";
import { ReviewsSection } from "./reviews-section";
import { DetailBones } from "./skeleton";

export { CourseDetailSkeleton } from "./skeleton";
export { CourseNotFound } from "./not-found";

/**
 * 라우트 `courses/[id]` 의 본문. 라우트 파일은 정적 Server Component 로 두고(src/app/.ai.md → Data routes)
 * URL 의 id 는 서버 params 가 아니라 여기서 `useParams` 로 읽는다. 그래야 본문이 서버 왕복 없이 바로 그려진다.
 */
export function CourseDetailRoute() {
  const { id } = useParams<{ id?: string }>();
  return <CourseDetail courseId={id} />;
}

// 클래스 상세. 완성작 → 과정 장면 → 준비물 → 커리큘럼 → 강사 이야기로 이어지고, 내용은 모두 관리자 강의 편집에서 고친다.
// 읽는 상태: useCatalog detail(.suspend(courseId)) — 리소스 하나, `.suspend` 하나. 수강평은 reviews-section 이 별도 query 로 지연 로드한다.
//
// 진입 셋이 같은 `.suspend(id)` 한 줄을 탄다. 무엇을 그릴지는 모델의 `seed` 가 정한다(state.ai.md → Detail seed).
//   - 직접 진입·새로고침·공유·봇: suspend → 같은 요청에서 SSR(SEO), 결과가 클라 캐시로 스트리밍. 전체 필드(CourseView).
//   - 목록에서 소프트 내비: 목록 항목(CourseSummary)이 seed 라 기다리지 않고 사진·제목·가격을 바로 그린다(`isPartial: true`).
//     상세 전용 영역만 뼈대이고, 커밋 뒤 전체 응답이 오면 덮는다.
// `data === null` 은 없는·비공개 강의(API 가 null 을 돌려준다). 업그레이드 실패(`isError`)는 seed 내용을 지우지 않고 재시도만 보여 준다.
export default function CourseDetail({ courseId }: { courseId: string | undefined }) {
  const catalog = useCatalog((state) => ({
    // 뒤로 가는 동안 라우터에서 ID가 사라져도 이 화면의 마지막 조회를 유지한다.
    detail: state.detail.suspend(courseId ?? keepPreviousKey),
    actions: state.actions,
  }));
  useVisitorRefresh(
    () =>
      Promise.all([
        catalog.actions.refreshDetail(),
        catalog.actions.refreshReviews(),
      ]),
    courseId,
  );
  const course = catalog.detail.data;
  if (courseId == null && !course && !catalog.detail.isSuccess) return null;
  if (!course) return <CourseNotFound />;
  // 전체(CourseView)면 값, seed 만 있으면 null. 상세 전용 영역은 필드 유무가 아니라 이 값으로 분기한다.
  const full = catalog.detail.isPartial ? null : catalog.detail.data;

  return (
    <main className="app-body has-bottom-bar">
      <div className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] md:items-start md:gap-8 lg:gap-12 md:pt-10">
        <CourseGallery course={course} detail={full?.detail ?? null} />
        <CourseSummaryPanel course={course} full={full} />
      </div>
      {full ? (
        <>
          <SectionTabs course={full} />
          {full.description ? (
            <p className="wrap mt-9 max-w-[1304px] text-[18px] leading-[1.7] whitespace-pre-line md:mt-14 md:text-[22px]">
              <span className="block max-w-3xl break-keep">{full.description}</span>
            </p>
          ) : null}
          <WorksSection works={full.detail.works} title={full.title} />
          <ScenesSection scenes={full.detail.scenes} />
          <SuppliesSection detail={full.detail} />
          <CurriculumSection sections={full.sections} />
          <TeacherSection course={full} />
          <ReviewsSection courseId={full.id} />
        </>
      ) : catalog.detail.isError ? (
        // 업그레이드 실패. 목록에서 온 내용은 그대로 두고 상세 전용 영역만 다시 받는다.
        <p className="wrap mt-10 flex items-center gap-3 text-body">
          클래스 내용을 불러오지 못했어요.
          <Button variant="outline" onClick={() => catalog.actions.refreshDetail()}>
            다시 시도
          </Button>
        </p>
      ) : (
        <DetailBones />
      )}
      <CourseActionBar course={course} full={full} />
    </main>
  );
}
