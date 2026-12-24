import { cn } from "@/lib/utils/cn";

/** 한 시간짜리 시계에서 그 시간만큼 칠한 조각. 15분이면 4분의 1이 노랗다. */
export function MinutePie({
  minutes,
  className,
}: {
  minutes: number;
  className?: string;
}) {
  const share = Math.min(Math.max(minutes, 0), 59.9) / 60;
  const angle = share * 2 * Math.PI;
  const x = (12 + 9 * Math.sin(angle)).toFixed(3);
  const y = (12 - 9 * Math.cos(angle)).toFixed(3);
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-4 shrink-0", className)}>
      <circle cx="12" cy="12" r="9" fill="var(--background)" />
      <path
        d={`M12 12V3A9 9 0 ${share > 0.5 ? 1 : 0} 1 ${x} ${y}Z`}
        fill="var(--sun)"
      />
      <circle
        cx="12"
        cy="12"
        r="9.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
