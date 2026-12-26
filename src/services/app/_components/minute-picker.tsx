"use client";
import { Button } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { MinutePie } from "./minute-pie";

/** 0 은 시간을 가리지 않는다는 뜻이다. */
const CHOICES = [
  { minutes: 10, label: "10분 이하" },
  { minutes: 15, label: "15분 이하" },
  { minutes: 20, label: "20분 이하" },
  { minutes: 0, label: "전체" },
];

export function MinutePicker({
  value,
  onChange,
  className,
}: {
  value: number;
  onChange(minutes: number): void;
  className?: string;
}) {
  return (
    <div role="group" aria-label="차시당 평균 시간" className={cn("flex gap-1 max-md:w-full md:gap-2", className)}>
      {CHOICES.map(({ minutes, label }) => {
        const on = value === minutes;
        return (
          <Button
            key={minutes}
            variant="plain"
            size="none"
            aria-pressed={on}
            onClick={() => onChange(minutes)}
            className={cn(
              "h-11 gap-1 rounded-full border px-1 text-body-sm max-md:grow md:px-4 md:text-label",
              on
                ? "border-foreground bg-foreground font-semibold text-background"
                : "border-input hover:border-foreground",
            )}
          >
            {minutes ? (
              <MinutePie minutes={minutes} className={cn("size-[18px] max-[380px]:hidden", on && "text-foreground")} />
            ) : null}
            {label}
          </Button>
        );
      })}
    </div>
  );
}
