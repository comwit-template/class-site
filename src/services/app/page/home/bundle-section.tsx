"use client";
import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { Photo } from "@/services/app/_components/photo";

const FIRST = {
  filter: { search: "", category: "", kind: "bundle", sort: "latest" },
  pageable: { page: 1, limit: 3 },
} as const;

/** 함께 들으면 이어지는 묶음. */
export function BundleSection() {
  const bundles = useCatalog((state) => state.products.suspend(FIRST)).data.items;
  if (!bundles.length) return null;
  return (
    <section className="wrap mt-16 md:mt-24">
      <h2 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        이어서 듣기 좋은 묶음
      </h2>
      <ul className="mt-5 grid gap-x-5 gap-y-5 md:mt-7 md:grid-cols-3">
        {bundles.map((bundle) => (
          <li key={bundle.id}>
            <Link
              href={`/products/${bundle.id}`}
              className="group flex items-center gap-4 md:block"
            >
              <Photo
                image={bundle.thumbnail}
                className="aspect-square w-28 shrink-0 rounded-card transition-opacity group-hover:opacity-90 md:aspect-[3/2] md:w-full"
              />
              <span className="block md:mt-3.5">
                <span className="block text-title-md md:text-title-lg">{bundle.title}</span>
                <span className="mt-1 block text-body-sm break-keep text-soft-foreground md:text-body">
                  {bundle.summary}
                </span>
                <span className="mt-1.5 block text-body font-semibold">
                  클래스 {bundle.courseCount}개 · {bundle.priceLabel}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
