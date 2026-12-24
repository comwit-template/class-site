"use client";

import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { Pager } from "@/lib/components/ui/pager";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { Photo } from "@/services/app/_components/photo";

// 읽는 상태: useCatalog products(.suspend — 필터·페이지는 모델의 productFilter/productPage).
// CourseList 와 같은 규칙: 직접 진입은 SSR, 다시 돌아오면 캐시로 바로, 페이지 변경은 keepPreviousData 로 지금 목록 유지.
// 카드는 평범한 <Link>. product query 의 `seed` 가 이 목록 항목으로 상세 첫 화면을 바로 그린다(state.ai.md → Detail seed).
export function ProductList() {
  const catalog = useCatalog((state) => ({
    list: state.products.suspend({
      filter: state.productFilter,
      pageable: { page: state.productPage, limit: 20 },
    }),
    actions: state.actions,
  }));
  const list = catalog.list;
  if (list.isError)
    return <p className="mt-8 text-body text-destructive">{list.error}</p>;
  if (!list.data.items.length)
    return <EmptyState className="mt-8" title="아직 묶음이 없어요" />;
  return (
    <>
      <ul
        aria-busy={list.isFetching}
        className="mt-5 grid gap-x-5 gap-y-10 md:mt-9 md:grid-cols-3"
      >
        {list.data.items.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`} className="group block">
              <Photo
                image={product.thumbnail}
                className="aspect-[3/2] w-full rounded-card transition-opacity group-hover:opacity-90"
              />
              <h2 className="mt-4 text-title-lg break-keep">{product.title}</h2>
              <p className="mt-1 text-body break-keep text-soft-foreground">
                {product.summary}
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-body font-semibold">
                {product.courseCount > 0
                  ? `클래스 ${product.courseCount}개`
                  : `파일 ${product.fileCount}개`}{" "}
                · {product.priceLabel}
                {product.originalPriceLabel ? (
                  <s className="text-body-sm font-normal text-muted-foreground">
                    {product.originalPriceLabel}
                  </s>
                ) : null}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Pager
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(page) => catalog.actions.setProductPage(page)}
      />
    </>
  );
}
