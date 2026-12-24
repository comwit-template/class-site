"use client";

import { useEffect, useState } from "react";
import type { CourseView } from "@/lib/course";
import { cn } from "@/lib/utils/cn";

/** 긴 상세를 건너뛰는 탭. 내용이 있는 자리만 나온다. */
export function SectionTabs({ course }: { course: CourseView }) {
  const { works, scenes, supplies, suppliesImage } = course.detail;
  const tabs = [
    works.length && { id: "works", label: "완성작" },
    scenes.length && { id: "scenes", label: "과정" },
    (supplies.length || suppliesImage) && { id: "supplies", label: "준비물" },
    course.sections.length && { id: "curriculum", label: "커리큘럼" },
    course.instructor && { id: "teacher", label: "선생님" },
  ].filter((tab): tab is { id: string; label: string } => Boolean(tab));
  const ids = tabs.map((tab) => tab.id).join();
  const [current, setCurrent] = useState("");
  useEffect(() => {
    // 화면 위쪽 3분의 1을 지나는 자리를 지금 보는 곳으로 본다.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setCurrent(entry.target.id);
          else if (
            // 첫 자리보다 위로 올라가면 고른 탭이 없다.
            ids.startsWith(entry.target.id) &&
            entry.boundingClientRect.top > 0
          )
            setCurrent("");
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const id of ids.split(",")) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);
  if (tabs.length < 2) return null;
  return (
    <nav
      aria-label="상세 바로가기"
      className="sticky top-14 z-(--z-sticky) mt-8 border-b border-border bg-background md:top-[72px] md:mt-14"
    >
      <ul className="wrap flex justify-between gap-1 md:justify-start md:gap-9">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <a
              href={`#${tab.id}`}
              aria-current={current === tab.id ? "true" : undefined}
              className={cn(
                "-mb-px flex h-12 items-center border-b-2 px-0.5 text-body whitespace-nowrap",
                current === tab.id
                  ? "border-foreground font-bold"
                  : "border-transparent text-soft-foreground",
              )}
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
