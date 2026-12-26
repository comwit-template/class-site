"use client";

import type { ItemType } from "@/lib/course";
import { useCatalog } from "@/services/app/state/catalog";
import { MinutePie } from "@/services/app/_components/minute-pie";
import { Photo } from "@/services/app/_components/photo";

// 무엇을 신청하는지 사진과 함께 다시 보여 준다. 읽는 상태: useCatalog detail 또는 product(.load(id)).
export function CheckoutItem(props: {
  itemType: ItemType;
  itemId: string;
  title: string;
}) {
  return props.itemType === "course" ? (
    <CourseItem {...props} />
  ) : (
    <BundleItem {...props} />
  );
}

function CourseItem({ itemId, title }: { itemId: string; title: string }) {
  const course = useCatalog((state) => state.detail.load(itemId)).data;
  return (
    <div>
      <Photo
        eager
        image={course?.thumbnail}
        className="aspect-[3/2] w-full rounded-card"
      />
      <h2 className="mt-4 text-[20px] font-bold tracking-tight break-keep md:text-[24px]">
        {title}
      </h2>
      {course?.lessonMinutes ? (
        <p className="mt-1.5 flex items-center gap-1.5 text-body text-soft-foreground">
          <MinutePie minutes={course.lessonMinutes} />
          차시당 평균 {course.lessonMinutes}분 · 총 {course.lessonCount}차시
          {course.instructorName ? ` · ${course.instructorName}` : null}
        </p>
      ) : null}
    </div>
  );
}

function BundleItem({ itemId, title }: { itemId: string; title: string }) {
  const bundle = useCatalog((state) => state.product.load(itemId)).data;
  return (
    <div>
      <h2 className="text-[20px] font-bold tracking-tight break-keep md:text-[24px]">
        {title}
      </h2>
      <ul className="mt-4 grid gap-4">
        {(bundle?.courses ?? []).map((course) => (
          <li key={course.id} className="flex items-center gap-4">
            <Photo
              image={course.thumbnail}
              className="aspect-[3/2] w-36 shrink-0 rounded-card md:w-52"
            />
            <span>
              <span className="block text-body font-semibold break-keep md:text-[17px]">
                {course.title}
              </span>
              <span className="text-body-sm text-soft-foreground">
                총 {course.lessonCount}차시
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
