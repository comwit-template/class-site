"use client";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { AdminSection } from "@/services/admin/_components";
import { IconAction } from "@/services/admin/_components/course";
import { ImageUpload } from "@/services/admin/page/courses/image-upload";
import type { CourseDetailContent } from "@/services/admin/state/courses";

const replace = <T,>(items: T[], index: number, item: T) =>
  items.map((old, i) => (i === index ? item : old));
const without = <T,>(items: T[], index: number) =>
  items.filter((_, i) => i !== index);
function move<T>(items: T[], index: number, direction: -1 | 1) {
  const next = [...items];
  [next[index], next[index + direction]] = [next[index + direction], next[index]];
  return next;
}

/** 상세페이지의 완성작, 과정 장면, 준비물. 비워 두면 그 자리는 화면에 나오지 않는다. */
export function DetailSection({
  detail,
  busy,
  onChange,
}: {
  detail: CourseDetailContent;
  busy: boolean;
  onChange(detail: CourseDetailContent): void;
}) {
  const { works, scenes, supplies, suppliesImage } = detail;
  const change = (patch: Partial<CourseDetailContent>) =>
    onChange({ ...detail, ...patch });
  return (
    <>
      <AdminSection title="완성작 사진" meta={`${works.length}장`}>
        {works.length ? (
          <ul className="flex flex-wrap gap-3">
            {works.map((image, i) => (
              <li key={image.url} className="space-y-1">
                <img
                  src={image.thumb ?? image.url}
                  width={image.width}
                  height={image.height}
                  alt={`완성작 ${i + 1}`}
                  className="h-32 w-28 rounded-control object-cover"
                />
                <div className="flex">
                  <IconAction
                    icon={ArrowUp}
                    label={`완성작 ${i + 1} 앞으로`}
                    disabled={busy || i === 0}
                    onClick={() => change({ works: move(works, i, -1) })}
                  />
                  <IconAction
                    icon={Trash2}
                    label={`완성작 ${i + 1} 삭제`}
                    disabled={busy}
                    onClick={() => change({ works: without(works, i) })}
                  />
                </div>
              </li>
            ))}
          </ul>
        ) : null}
        <ImageUpload
          label="사진 추가"
          folder="courses"
          value={null}
          disabled={busy || works.length >= 8}
          onChange={(image) => image && change({ works: [...works, image] })}
        />
      </AdminSection>

      <AdminSection title="과정 장면" meta={`${scenes.length}개`}>
        {scenes.map((scene, i) => {
          const name = `장면 ${i + 1}`;
          return (
            <div key={`${scene.image.url}-${i}`} className="flex flex-wrap gap-3">
              <img
                src={scene.image.thumb ?? scene.image.url}
                width={scene.image.width}
                height={scene.image.height}
                alt={name}
                className="h-24 w-36 rounded-control object-cover"
              />
              <div className="grid min-w-60 flex-1 gap-2">
                <Input
                  aria-label={`${name} 제목`}
                  placeholder="제목"
                  maxLength={60}
                  value={scene.title}
                  onChange={(e) =>
                    change({
                      scenes: replace(scenes, i, {
                        ...scene,
                        title: e.target.value,
                      }),
                    })
                  }
                />
                <Input
                  aria-label={`${name} 설명`}
                  placeholder="짧은 설명"
                  maxLength={200}
                  value={scene.text}
                  onChange={(e) =>
                    change({
                      scenes: replace(scenes, i, {
                        ...scene,
                        text: e.target.value,
                      }),
                    })
                  }
                />
              </div>
              <div className="flex">
                <IconAction
                  icon={ArrowUp}
                  label={`${name} 위로`}
                  disabled={busy || i === 0}
                  onClick={() => change({ scenes: move(scenes, i, -1) })}
                />
                <IconAction
                  icon={ArrowDown}
                  label={`${name} 아래로`}
                  disabled={busy || i === scenes.length - 1}
                  onClick={() => change({ scenes: move(scenes, i, 1) })}
                />
                <IconAction
                  icon={Trash2}
                  label={`${name} 삭제`}
                  disabled={busy}
                  onClick={() => change({ scenes: without(scenes, i) })}
                />
              </div>
            </div>
          );
        })}
        <ImageUpload
          label="장면 추가"
          folder="courses"
          value={null}
          disabled={busy || scenes.length >= 12}
          onChange={(image) =>
            image &&
            change({ scenes: [...scenes, { image, title: "", text: "" }] })
          }
        />
      </AdminSection>

      <AdminSection
        title="준비물"
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy || supplies.length >= 20}
            onClick={() =>
              change({ supplies: [...supplies, { name: "", note: "" }] })
            }
          >
            <Plus className="size-4" aria-hidden="true" />
            준비물 추가
          </Button>
        }
      >
        {supplies.map((item, i) => {
          const name = `준비물 ${i + 1}`;
          return (
            <div key={i} className="flex items-end gap-2">
              <TextField label={name} className="flex-1" required>
                <Input
                  value={item.name}
                  maxLength={60}
                  required
                  onChange={(e) =>
                    change({
                      supplies: replace(supplies, i, {
                        ...item,
                        name: e.target.value,
                      }),
                    })
                  }
                />
              </TextField>
              <TextField label="도움말" className="flex-1">
                <Input
                  value={item.note}
                  maxLength={100}
                  onChange={(e) =>
                    change({
                      supplies: replace(supplies, i, {
                        ...item,
                        note: e.target.value,
                      }),
                    })
                  }
                />
              </TextField>
              <IconAction
                icon={Trash2}
                label={`${name} 삭제`}
                disabled={busy}
                onClick={() => change({ supplies: without(supplies, i) })}
              />
            </div>
          );
        })}
        <ImageUpload
          label="준비물 사진"
          folder="courses"
          value={suppliesImage}
          disabled={busy}
          onChange={(image) => change({ suppliesImage: image })}
        />
      </AdminSection>
    </>
  );
}
