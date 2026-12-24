"use client";

import type { CourseDetailContent } from "@/lib/course";
import { Photo } from "@/services/app/_components/photo";
import { sectionBox, sectionTitle } from "./works-section";

/** 준비물 사진과 목록. */
export function SuppliesSection({ detail }: { detail: CourseDetailContent }) {
  if (!detail.supplies.length && !detail.suppliesImage) return null;
  return (
    <section id="supplies" className={sectionBox}>
      <div className="items-center gap-14 md:wrap md:grid md:grid-cols-[1.25fr_1fr]">
        {detail.suppliesImage ? (
          <Photo
            image={detail.suppliesImage}
            alt="준비물"
            className="aspect-[3/2] w-full md:rounded-card"
          />
        ) : null}
        <div className="max-md:px-5 max-md:pt-6">
          <h2 className={sectionTitle}>준비물</h2>
          <ul className="mt-3 md:mt-5">
            {detail.supplies.map((item, i) => (
              <li
                key={`${item.name}-${i}`}
                className="border-b border-border py-3 last:border-b-0"
              >
                <span className="text-[17px] font-semibold">{item.name}</span>
                {item.note ? (
                  <span className="mt-0.5 block text-body text-soft-foreground">
                    {item.note}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
