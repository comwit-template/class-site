"use client";
import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { Photo } from "@/services/app/_components/photo";

/** 분야. 사진과 이름은 관리자 강의 → 카테고리에서 고친다. */
export function CategoryRow() {
  const categories = useCatalog((state) => state.categories.suspend()).data;
  if (!categories.length) return null;
  return (
    <nav aria-label="분야" className="wrap mt-5 md:mt-7">
      <ul className="grid grid-cols-6 gap-x-1 gap-y-4 md:flex md:flex-wrap md:justify-between md:gap-x-6">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/courses?category=${category.slug}`}
              className="group flex flex-col items-center gap-2 md:flex-row md:gap-3.5"
            >
              <Photo
                small
                eager
                image={category.image}
                className="aspect-square w-full max-w-[52px] rounded-full md:max-w-16"
              />
              <span className="text-caption font-medium whitespace-nowrap underline-offset-4 group-hover:underline md:text-[17px] md:font-semibold">
                {category.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
