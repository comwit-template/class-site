"use client";

import { keepPreviousKey } from "@/lib/state";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCatalog } from "@/services/app/state/catalog";
import { siteText } from "@/lib/ui-text";
import { Button } from "@/lib/components/ui/button";
import { MarkdownViewer } from "@/lib/components/ui/markdown-viewer";
import { sectionMarkdown } from "@/lib/markdown-content";
import { cn } from "@/lib/utils/cn";
import { useVisitorRefresh } from "@/services/app/_components/visitor-only";
import type { ProductSummary, ProductView } from "@/lib/course";
import { Photo } from "@/services/app/_components/photo";
import { ProductNotFound } from "./not-found";
import { ProductActionBones, ProductSectionBones } from "./skeleton";

export { ProductDetailSkeleton } from "./skeleton";
export { ProductNotFound } from "./not-found";

/** 라우트 `products/[id]` 의 본문. course-detail 과 같은 구조: 라우트 파일은 정적, id 는 여기서 `useParams` 로 읽는다. */
export function ProductDetailRoute() {
  const { id } = useParams<{ id?: string }>();
  return <ProductDetail productId={id} />;
}

// 읽는 상태: useCatalog product(.suspend(productId)). 강의 상세(course-detail)와 같은 세 진입, 같은 `seed` 규칙:
//   - 직접 진입·새로고침·공유·봇: suspend → 같은 요청에서 SSR(SEO). 전체 필드(ProductView).
//   - 목록에서 소프트 내비: products 목록 항목(ProductSummary)이 seed 라 제목·가격·요약을 바로 그린다(`isPartial: true`).
//     상세 전용 영역(소개·파일·포함 강의·구매 여부)만 뼈대이고, 전체 응답이 오면 덮는다.
//   - 목록 데이터 없는 소프트 내비(묶음 강의 → 상품 등): 라우트의 ProductDetailSkeleton 뒤 클라에서 받는다.
// `data === null` 은 없는·비공개 상품. 파일은 이름·크기만 보여 준다. 다운로드는 구매 뒤 `/account/products` 에서 한다.
export default function ProductDetail({ productId }: { productId: string | undefined }) {
  const catalog = useCatalog((state) => ({
    // 뒤로 가는 동안 라우터에서 ID가 사라져도 이 화면의 마지막 조회를 유지한다.
    product: state.product.suspend(productId ?? keepPreviousKey),
    actions: state.actions,
  }));
  useVisitorRefresh(() => catalog.actions.refreshProduct(), productId);
  const product = catalog.product.data;
  if (productId == null && !product && !catalog.product.isSuccess) return null;
  if (!product) return <ProductNotFound />;
  const full = catalog.product.isPartial ? null : catalog.product.data;
  const bones = !full && !catalog.product.isError;

  return (
    <main className="app-body has-bottom-bar">
      <div className="md:wrap md:grid md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] md:items-start md:gap-12 md:pt-10">
        <Photo
          eager
          image={product.thumbnail}
          className="aspect-[4/3] w-full md:aspect-[3/2] md:rounded-card"
        />
        <div className="max-md:px-5 max-md:pt-5 md:sticky md:top-[104px]">
          <h1 className="text-[26px] leading-[1.3] font-bold tracking-tight break-keep md:text-[32px]">
            {product.title}
          </h1>
          {product.summary ? (
            <p className="mt-2 text-[17px] leading-relaxed break-keep text-soft-foreground">
              {product.summary}
            </p>
          ) : null}
          <p className="mt-5 text-[26px] font-bold tracking-tight max-md:hidden">
            {product.priceLabel}
            {product.originalPriceLabel ? (
              <s className="ml-2.5 text-body font-normal text-muted-foreground">
                {product.originalPriceLabel}
              </s>
            ) : null}
          </p>
          <div className="mt-4 flex max-md:hidden">
            <Action product={product} full={full} />
          </div>
        </div>
      </div>

      <div className="wrap">
        {full ? (
          <>
            {full.description ? (
              <MarkdownViewer
                value={full.description}
                className={cn(
                  "mt-8 max-w-3xl break-keep text-[18px] leading-[1.7] md:mt-14 md:text-[20px]",
                  sectionMarkdown,
                )}
              />
            ) : null}
            {full.courses.length > 0 ? (
              <section className="mt-12 md:mt-20">
                <h2 className="text-[22px] font-bold tracking-tight md:text-[28px]">
                  이 순서로 들어요
                </h2>
                <ol className="mt-5 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-5">
                  {full.courses.map((course, i) => (
                    <li key={course.id}>
                      <Link href={`/courses/${course.id}`} className="group block">
                        <Photo
                          image={course.thumbnail}
                          className="aspect-[3/2] w-full rounded-card transition-opacity group-hover:opacity-90"
                        />
                        <span className="mt-4 flex items-start gap-3">
                          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sun text-label font-bold">
                            {i + 1}
                          </span>
                          <span>
                            <span className="block text-[18px] leading-7 font-bold break-keep">
                              {course.title}
                            </span>
                            <span className="text-body text-soft-foreground">
                              총 {course.lessonCount}차시
                            </span>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {full.files.length > 0 ? (
              <section className="mt-12 md:mt-20">
                <h2 className="text-[22px] font-bold tracking-tight md:text-[28px]">
                  들어 있는 파일
                </h2>
                <ul className="mt-4 max-w-2xl">
                  {full.files.map((file) => (
                    <li
                      key={file.id}
                      className="flex justify-between gap-6 border-b border-border py-3.5 text-body"
                    >
                      {file.name}
                      <span className="text-muted-foreground">{file.sizeLabel}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </>
        ) : bones ? (
          <ProductSectionBones />
        ) : (
          <p className="mt-10 flex items-center gap-3 text-body">
            내용을 불러오지 못했어요.
            <Button variant="outline" onClick={() => catalog.actions.refreshProduct()}>
              다시 시도
            </Button>
          </p>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-(--z-appbar) flex items-center gap-4 border-t border-border bg-background px-5 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] md:hidden">
        <span className="text-[17px] font-bold whitespace-nowrap">
          {product.priceLabel}
        </span>
        <Action product={product} full={full} />
      </div>
    </main>
  );
}

function Action({
  product,
  full,
}: {
  product: ProductSummary;
  full: ProductView | null;
}) {
  if (!full) return <ProductActionBones />;
  return (
    <Button
      asChild
      variant="plain"
      size="none"
      className="h-[52px] flex-1 rounded-full bg-sun px-6 text-[17px] font-bold hover:bg-sun-strong"
    >
      <Link href={full.purchase ? "/account/products" : `/checkout/product/${product.id}`}>
        {full.purchase
          ? siteText.pages["my-products"]
          : product.isFree
            ? "무료로 받기"
            : "신청하기"}
      </Link>
    </Button>
  );
}
