"use client";

import { useState } from "react";
import type { SectionView } from "@/services/app/state/catalog";
import { Button } from "@/lib/components/ui/button";
import { MarkdownViewer } from "@/lib/components/ui/markdown-viewer";
import { sectionMarkdown } from "@/lib/markdown-content";
import { LessonMedia } from "@/services/app/_components/lesson-media";
import { MinutePie } from "@/services/app/_components/minute-pie";
import { Photo } from "@/services/app/_components/photo";
import { sectionBox, sectionTitle } from "./works-section";

/**
 * 커리큘럼. 상태를 읽지 않는 순수 섹션 — 맛보기 차시는 그 자리에서 펼쳐 본다.
 * 공개 상세에선 맛보기 차시만 video·content 가 채워져 있다(수강 중이면 전부).
 */
export function CurriculumSection({ sections }: { sections: SectionView[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  if (sections.length === 0) return null;
  return (
    <section id="curriculum" className={sectionBox}>
      <div className="wrap">
        <h2 className={sectionTitle}>커리큘럼</h2>
        <ol className="mt-3 md:mt-5">
          {sections.map((section) => (
            <li
              key={section.id}
              className="gap-14 border-t border-border py-6 first:border-t-0 md:grid md:grid-cols-[240px_minmax(0,1fr)] md:py-9"
            >
              <h3 className="mb-4 text-[18px] font-bold break-keep md:text-[20px]">
                {section.title}
              </h3>
              <ol className="grid gap-4">
                {section.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <div className="flex items-center gap-4">
                      <Photo
                        small
                        image={lesson.image}
                        className="aspect-[3/2] w-[104px] shrink-0 rounded-[10px] md:w-32"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-body font-semibold break-keep md:text-[17px]">
                          {lesson.title}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-body-sm text-soft-foreground">
                          <MinutePie minutes={lesson.durationSeconds / 60} />
                          {lesson.durationLabel}
                        </p>
                      </div>
                      {lesson.isPreview ? (
                        <Button
                          variant="outline"
                          size="lg"
                          className="px-4"
                          aria-expanded={openId === lesson.id}
                          onClick={() =>
                            setOpenId(openId === lesson.id ? null : lesson.id)
                          }
                        >
                          {openId === lesson.id ? "닫기" : "맛보기"}
                        </Button>
                      ) : null}
                    </div>
                    {openId === lesson.id ? (
                      <div className="mt-4 max-w-3xl">
                        <LessonMedia key={lesson.id} lesson={lesson} className="rounded-card" />
                        {lesson.content ? (
                          <MarkdownViewer
                            value={lesson.content}
                            className={`mt-4 break-keep ${sectionMarkdown}`}
                          />
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
