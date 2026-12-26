"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { anyCourse, courseFilterSchema } from "@/lib/course";
import { useCatalog } from "@/services/app/state/catalog";
import { courseText, siteText } from "@/lib/ui-text";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/lib/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { Pager } from "@/lib/components/ui/pager";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { CourseCard } from "@/services/app/_components/course-card";
import { MinutePicker } from "@/services/app/_components/minute-picker";
import { Photo } from "@/services/app/_components/photo";
import { SearchForm } from "@/services/app/_components/site-header";

// 읽는 상태: useCatalog list(.suspend), categories(.suspend), instructors(.suspend).
// 무엇을 거르는지는 주소(`?category=&teacher=&minutes=&level=&sort=&search=&page=`)에 있다. 그래서 새로 고침, 뒤로 가기,
// 공유가 모두 같은 목록을 연다. 바꾸는 동안에는 keepPreviousData 로 지금 목록을 그대로 둔다(state.ai.md).
// 카드는 평범한 <Link>. 상세 query 의 `seed` 가 이 목록 항목으로 상세 첫 화면을 바로 그린다(state.ai.md → Detail seed).
const ALL = "all";
const LEVELS = [
  { value: ALL, label: "모든 난이도" },
  { value: "beginner", label: "입문" },
  { value: "intermediate", label: "중급" },
  { value: "advanced", label: "고급" },
];
const SORTS = [
  { value: "latest", label: "새로 열린 순" },
  { value: "price_asc", label: "낮은 가격순" },
  { value: "price_desc", label: "높은 가격순" },
];

function useListAddress() {
  const params = useSearchParams();
  const router = useRouter();
  const text = (key: string) => params.get(key) ?? "";
  const parsed = courseFilterSchema.safeParse({
    search: text("search"),
    category: text("category"),
    instructor: text("teacher"),
    level: text("level"),
    minutes: Number(text("minutes")) || 0,
    sort: text("sort") || "latest",
  });
  return {
    // 손으로 고친 주소가 규칙에 안 맞으면 전체를 보여 준다.
    filter: parsed.success ? parsed.data : anyCourse,
    page: Math.max(1, Math.floor(Number(text("page"))) || 1),
    change(patch: Record<string, string>) {
      const next = new URLSearchParams(params);
      next.delete("page");
      for (const [key, value] of Object.entries(patch))
        if (value) next.set(key, value);
        else next.delete(key);
      const query = next.toString();
      router.replace(query ? `/courses?${query}` : "/courses", {
        scroll: "page" in patch,
      });
    },
  };
}

export function CourseList() {
  const { filter, page, change } = useListAddress();
  const catalog = useCatalog((state) => ({
    list: state.list.suspend({ filter, pageable: { page, limit: 20 } }),
    categories: state.categories.suspend(),
    instructors: state.instructors.suspend(),
  }));
  const list = catalog.list;
  const teacher = catalog.instructors.data.find((t) => t.id === filter.instructor);

  return (
    <>
      <SearchForm defaultValue={filter.search} className="mb-4 lg:hidden" />
      {teacher ? (
        <div className="mb-6 flex items-center gap-4 md:mb-8">
          {teacher.image ? (
            <Photo
              small
              image={teacher.image}
              className="size-20 shrink-0 rounded-full object-[50%_0%]"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
              {teacher.name}
            </h1>
            <p className="text-body text-soft-foreground">{teacher.title}</p>
          </div>
          <Button variant="outline" size="lg" onClick={() => change({ teacher: "" })}>
            <X aria-hidden />
            모두 보기
          </Button>
        </div>
      ) : (
        <h1 className="mb-5 text-[28px] font-bold tracking-tight max-md:sr-only">
          {filter.search
            ? `‘${filter.search}’ 찾기`
            : (catalog.categories.data.find((c) => c.slug === filter.category)
                ?.name ?? siteText.pages.courses)}
        </h1>
      )}

      <nav aria-label="분야" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
        <ul className="flex w-max gap-5 border-b border-border md:w-full md:gap-7">
          {[{ id: ALL, slug: "", name: courseText.all }, ...catalog.categories.data].map(
            ({ id, slug, name }) => {
              const on = filter.category === slug;
              return (
                <li key={id}>
                  <Button
                    variant="plain"
                    size="none"
                    aria-pressed={on}
                    onClick={() => change({ category: slug })}
                    className={cn(
                      "-mb-px h-11 rounded-none border-b-2 px-0.5 text-body",
                      on
                        ? "border-foreground font-bold"
                        : "border-transparent text-soft-foreground hover:text-foreground",
                    )}
                  >
                    {name}
                  </Button>
                </li>
              );
            },
          )}
        </ul>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-6">
        <span className="mr-2 text-label font-semibold max-md:w-full">차시당 평균 시간</span>
        <MinutePicker
          value={filter.minutes}
          onChange={(minutes) => change({ minutes: minutes ? String(minutes) : "" })}
        />
        <div className="flex items-center gap-2 max-md:w-full md:ml-auto">
          <span className="mr-auto text-body-sm text-soft-foreground md:mr-2">
            {list.data.total}개
          </span>
          <Picker
            label="난이도"
            options={LEVELS}
            value={filter.level || ALL}
            onChange={(value) => change({ level: value === ALL ? "" : value })}
          />
          <Picker
            label="정렬"
            options={SORTS}
            value={filter.sort}
            onChange={(value) => change({ sort: value === "latest" ? "" : value })}
          />
        </div>
      </div>

      {list.isError ? (
        <p className="mt-8 text-body text-destructive">{list.error}</p>
      ) : list.data.items.length === 0 ? (
        <EmptyState
          className="mt-10"
          title="맞는 클래스가 없어요"
          description="시간이나 난이도를 넓혀 보세요."
          action={
            <Button asChild>
              <Link href="/courses">모두 보기</Link>
            </Button>
          }
        />
      ) : (
        <ul aria-busy={list.isFetching} className="course-grid mt-5 md:mt-8">
          {list.data.items.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      )}

      <Pager
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(next) => change({ page: next > 1 ? String(next) : "" })}
      />
    </>
  );
}

function Picker({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange(value: string): void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="h-10 rounded-full px-4">
        {/* 서버가 그린 화면에도 고른 값이 보이게 글자를 직접 넣는다. */}
        <SelectValue>
          {options.find((option) => option.value === value)?.label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
