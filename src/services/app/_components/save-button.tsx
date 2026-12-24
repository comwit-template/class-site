"use client";
import { Heart } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { useSaved } from "@/services/app/state/saved";

/** 찜. 카드 안에서는 사진 오른쪽 위에, 상세에서는 신청 버튼 옆에 놓는다. */
export function SaveButton({
  courseId,
  title,
  className,
}: {
  courseId: string;
  title: string;
  className?: string;
}) {
  const saved = useSaved();
  const on = saved.ids.includes(courseId);
  return (
    <Button
      variant="plain"
      size="none"
      aria-pressed={on}
      aria-label={`${title} 찜`}
      onClick={() => saved.toggle(courseId)}
      className={cn("grid size-11 place-items-center rounded-full", className)}
    >
      <Heart
        className={cn(
          "size-6 stroke-foreground stroke-[1.6]",
          on ? "fill-sun" : "fill-background/80",
        )}
      />
    </Button>
  );
}
