"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, House, LayoutGrid, SquarePlay } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const TABS = [
  { href: "/", label: "홈", icon: House },
  { href: "/courses", label: "클래스", icon: LayoutGrid },
  { href: "/saved", label: "찜", icon: Heart },
  { href: "/account/courses", label: "내 클래스", icon: SquarePlay },
];
export const isTabPath = (path: string) =>
  TABS.some((tab) => tab.href === path);
/** 신청 막대나 차시 이동 막대가 아래를 쓰는 화면에서는 탭을 숨긴다. */
const ownsBottom = (path: string) =>
  /^\/(courses|products|checkout|learn)\//.test(path);

/** 휴대폰 하단 탭. */
export function TabBar() {
  const path = usePathname();
  if (ownsBottom(path)) return null;
  return (
    <nav
      aria-label="하단 메뉴"
      className="fixed inset-x-0 bottom-0 z-(--z-appbar) grid grid-cols-4 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const on = path === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "flex h-(--bottom-nav-height) flex-col items-center justify-center gap-1 text-micro",
              on ? "font-bold" : "text-muted-foreground",
            )}
          >
            <Icon className={cn("size-6 stroke-[1.7]", on && "fill-sun")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
