"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteInfo } from "@/lib/site-info";
import { sampleCourse } from "@/lib/course-mode";
import { siteText } from "@/lib/ui-text";
import { cn } from "@/lib/utils/cn";

/** 운영자 정보. 내용은 `src/lib/site-info.ts` 에서 고친다. 수강 화면에는 나오지 않는다. */
export function SiteFooter() {
  const path = usePathname();
  if (path.startsWith("/learn/")) return null;
  const company = [
    siteInfo.company,
    siteInfo.owner && `대표 ${siteInfo.owner}`,
    siteInfo.businessNumber && `사업자등록번호 ${siteInfo.businessNumber}`,
    siteInfo.mailOrderNumber && `통신판매업 ${siteInfo.mailOrderNumber}`,
  ].filter(Boolean).join(" · ");
  const contact = [siteInfo.address, siteInfo.hours, siteInfo.phone, siteInfo.email]
    .filter(Boolean).join(" · ");
  return (
    <footer className="border-t border-border bg-muted">
      <div
        className={cn(
          "wrap pt-9 pb-12 text-body-sm leading-relaxed text-soft-foreground",
          // 휴대폰 하단 탭이나 신청 막대에 가리지 않게 한다.
          "max-md:pb-[calc(100px+env(safe-area-inset-bottom))]",
        )}
      >
        <nav aria-label="하단 바로가기" className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-body font-medium text-foreground">
          <Link href="/courses">{siteText.pages.courses}</Link>
          <Link href="/products">{siteText.pages.products}</Link>
          <Link href="/notices">{siteText.pages.notices}</Link>
        </nav>
        {company && <p>{company}</p>}
        {contact && <p>{contact}</p>}
        {sampleCourse && (
          <p className="mt-4 text-foreground">
            체험 중에는 결제 없이 이 브라우저에만 찜과 신청 내역, 진도를 저장합니다.
          </p>
        )}
      </div>
    </footer>
  );
}
