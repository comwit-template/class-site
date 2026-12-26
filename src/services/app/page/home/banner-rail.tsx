"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { useContent } from "@/services/app/state/content";

/**
 * 넘기는 배너. 다음 배너가 옆에 걸쳐 보여 넘길 수 있다는 것을 바로 안다.
 * 관리자 배너 화면에서 사진, 문구, 바탕색, 순서를 고친다. 사진 배경과 바탕색을 맞추면 이음매가 보이지 않는다.
 */
export function BannerRail() {
  const banners = useContent((state) => state.banners.suspend()).data;
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  if (!banners.length) return null;
  const current = Math.min(index, banners.length - 1);
  const slides = () => [...(rail.current?.children ?? [])] as HTMLElement[];
  function step(direction: number) {
    const next = (current + direction + banners.length) % banners.length;
    const [first] = slides();
    rail.current?.scrollTo({
      left: slides()[next].offsetLeft - first.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section aria-label="배너" className="relative pt-1 md:pt-6">
      <div
        ref={rail}
        className="rail gap-3 md:gap-5"
        onScroll={(event) => {
          const el = event.currentTarget;
          // 끝까지 넘기면 마지막 배너가 왼쪽에 닿지 못하므로 따로 센다.
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
            return setIndex(banners.length - 1);
          const [first, second] = slides();
          if (second)
            setIndex(
              Math.round(el.scrollLeft / (second.offsetLeft - first.offsetLeft)),
            );
        }}
      >
        {banners.map((banner, i) => (
          <div
            key={banner.id}
            style={{ background: banner.color || "var(--muted)" }}
            className="relative h-[300px] w-[calc(100vw-52px)] max-w-[840px] overflow-hidden rounded-card md:h-[360px] md:w-[68vw]"
          >
            <img
              src={banner.image.url}
              width={banner.image.width}
              height={banner.image.height}
              alt={banner.headline ? "" : banner.title}
              loading={i < 2 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={
                banner.headline
                  ? "absolute right-0 bottom-0 h-[212px] w-full object-cover object-[70%_60%] md:h-full md:w-auto md:[mask-image:linear-gradient(to_right,transparent,black_18%)]"
                  : "size-full object-cover"
              }
            />
            {banner.headline && (
              <div className="absolute inset-x-5 top-5 md:inset-x-10 md:top-10 md:w-[34%] lg:w-[42%]">
                <p className="text-[22px] leading-tight font-bold tracking-tight text-balance break-keep md:text-[28px] lg:text-[38px]">
                  {banner.headline}
                </p>
                {banner.text && (
                  <p className="mt-1.5 text-body font-medium break-keep md:mt-3 lg:text-[17px]">
                    {banner.text}
                  </p>
                )}
              </div>
            )}
            {banner.linkUrl && (
              <Link
                href={banner.linkUrl}
                aria-label={[banner.headline || banner.title, banner.text]
                  .filter(Boolean)
                  .join(", ")}
                className="absolute inset-0"
              />
            )}
          </div>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 max-md:hidden">
          <div className="pointer-events-auto m-7 flex w-fit items-center rounded-full bg-background">
            <Button variant="plain" size="none" aria-label="이전 배너" onClick={() => step(-1)} className="grid size-10 place-items-center rounded-full">
              <ChevronLeft className="size-5" />
            </Button>
            <span aria-live="polite" className="w-10 text-center text-label font-semibold tabular-nums">
              {current + 1} / {banners.length}
            </span>
            <Button variant="plain" size="none" aria-label="다음 배너" onClick={() => step(1)} className="grid size-10 place-items-center rounded-full">
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
