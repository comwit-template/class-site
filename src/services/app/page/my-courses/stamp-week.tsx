"use client";

import { useState } from "react";
import { kstDay } from "@/lib/course";
import { useEnrollments } from "@/services/app/state/enrollments";
import { cn } from "@/lib/utils/cn";

const DAY = 24 * 60 * 60 * 1000;
const NAMES = ["월", "화", "수", "목", "금", "토", "일"];

/** 이번 주 월요일부터 일요일까지의 한국 날짜. */
function thisWeek() {
  const today = kstDay(Date.now());
  const noon = Date.parse(`${today}T12:00:00+09:00`);
  const monday = noon - ((new Date(noon).getUTCDay() + 6) % 7) * DAY;
  return NAMES.map((name, i) => ({ name, day: kstDay(monday + i * DAY), today }));
}

/** 하루 도장. 차시를 하나라도 끝낸 날에 찍힌다. */
export function StampWeek() {
  const stamps = useEnrollments((state) => state.stamps.load()).data;
  const [week] = useState(thisWeek);
  const count = week.filter(({ day }) => stamps.includes(day)).length;
  return (
    <section
      aria-label="하루 도장"
      className="flex flex-col justify-center gap-5 rounded-card bg-sun-surface p-5 md:p-8"
    >
      <div>
        <h2 className="text-title-lg md:text-[22px]">하루 도장</h2>
        <p className="mt-1 text-body text-soft-foreground">
          {count
            ? `이번 주에 ${count}일 들었어요`
            : "차시를 하나 끝내면 오늘 도장이 찍혀요"}
        </p>
      </div>
      <ol className="grid grid-cols-7 gap-1.5">
        {week.map(({ name, day, today }) => {
          const stamped = stamps.includes(day);
          return (
            <li key={day} className="text-center">
              <span
                className={cn(
                  "mx-auto grid aspect-square w-full max-w-12 place-items-center rounded-full text-body-sm font-bold tabular-nums",
                  stamped
                    ? "-rotate-6 bg-sun"
                    : "border-2 border-dashed border-foreground/20 font-medium text-soft-foreground",
                  day === today && !stamped && "border-foreground/70",
                )}
              >
                {Number(day.slice(-2))}
                {stamped ? <span className="sr-only">일, 도장 찍음</span> : null}
              </span>
              <span className={cn("mt-1.5 block text-caption", day === today && "font-bold")}>
                {name}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
