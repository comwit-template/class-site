"use client";

import { sampleCourse } from "@/lib/course-mode";
import { useState } from "react";
import { useCommunity } from "@/services/app/state/community";
import { Button } from "@/lib/components/ui/button";
import { Textarea } from "@/lib/components/ui/textarea";
import { TextField } from "@/lib/components/ui/text-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";

// 읽는 상태: useCommunity isSaving. 액션: writeReview. 성공하면 부모가 넘긴 onWritten 으로 상세의 수강평 목록을 다시 받는다.
export function ReviewForm({
  courseId,
  onWritten,
}: {
  courseId: string;
  onWritten?: () => void;
}) {
  const [rating, setRating] = useState("5");
  const [content, setContent] = useState("");
  const community = useCommunity((state) => ({
    isSaving: state.isSaving,
    actions: state.actions,
  }));
  return (
    <section className="mt-12 flex max-w-2xl flex-col gap-3">
      <h2 className="text-title-lg">수강평 남기기</h2>
      {sampleCourse ? (
        <p className="text-body-sm text-soft-foreground">수강평은 공개하지 않고 이 브라우저에만 저장합니다.</p>
      ) : null}
      <Select value={rating} onValueChange={setRating}>
        <SelectTrigger aria-label="별점" className="w-fit">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["5", "4", "3", "2", "1"].map((value) => (
            <SelectItem key={value} value={value}>
              {"★".repeat(Number(value))}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <TextField label="들어 보니 어땠나요?">
        <Textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="다섯 글자부터 남길 수 있어요."
        />
      </TextField>
      <Button
        type="button"
        size="lg"
        variant="outline"
        className="w-fit"
        disabled={community.isSaving || content.trim().length < 5}
        onClick={async () => {
          const id = await community.actions.writeReview({
            courseId,
            rating: Number(rating),
            content: content.trim(),
          });
          if (!id) return;
          setContent("");
          onWritten?.();
        }}
      >
        {sampleCourse ? "수강평 저장" : "남기기"}
      </Button>
    </section>
  );
}
