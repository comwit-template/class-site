"use client";
import { Button } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { MinutePie } from "./minute-pie";

/** 0 은 시간을 가리지 않는다는 뜻이다. */
const CHOICES = [
  { minutes: 10, label: "10분" },
  { minutes: 15, label: "15분" },
  { minutes: 20, label: "20분" },
  { minutes: 0, label: "넉넉해요" },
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
    <div role="group" aria-label="한 차시 시간" className={cn("flex gap-2 max-md:w-full", className)}>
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
              "h-11 gap-1.5 rounded-full border px-3 text-label max-md:flex-1 md:px-4",
              on
                ? "border-foreground bg-foreground font-semibold text-background"
                : "border-input hover:border-foreground",
            )}
          >
            {minutes ? (
              <MinutePie minutes={minutes} className={cn("size-[18px]", on && "text-foreground")} />
            ) : null}
            {label}
          </Button>
        );
      })}
    </div>
  );
}
