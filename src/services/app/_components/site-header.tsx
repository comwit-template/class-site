"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, Heart, Search } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { siteInfo } from "@/lib/site-info";
import { sampleCourse } from "@/lib/course-mode";
import { siteText } from "@/lib/ui-text";
import { cn } from "@/lib/utils/cn";
import { useUser } from "@/services/app/state/user";
import { isTabPath } from "./tab-bar";

const MENU = [
  { href: "/courses", label: siteText.pages.courses },
  { href: "/products", label: siteText.pages.products },
  { href: "/notices", label: siteText.pages.notices },
];
/** 앱처럼 쓰는 화면에서 뒤로 갈 곳이 없을 때 돌아갈 상위 화면. */
const parent = (path: string) =>
  path.startsWith("/learn") || path.startsWith("/account/")
    ? "/account/courses"
    : path.startsWith("/products/")
      ? "/products"
      : path.startsWith("/notices/")
        ? "/notices"
        : /^\/(courses|checkout)\//.test(path)
          ? "/courses"
          : "/";

export function Wordmark() {
  return (
    <Link href="/" aria-label={`${siteInfo.name} 홈`} className="shrink-0">
      <img src="/brand/wordmark.svg" alt="" width="124" height="32" className="h-7 w-auto md:h-8" />
    </Link>
  );
}

/** 모든 수강생 화면 위에 놓이는 메뉴. 견본에서는 로그인 없이 내 클래스가 열린다. */
export function SiteHeader() {
  const path = usePathname();
  const router = useRouter();
  const me = useUser((state) => state.me.data);
  const tab = isTabPath(path);
  return (
    <header className="sticky top-0 z-(--z-appbar) border-b border-border bg-background max-md:border-transparent">
      <div className="wrap flex h-14 items-center gap-2 md:h-[72px] md:gap-8">
        {tab ? null : (
          <Button
            variant="plain"
            size="none"
            aria-label="뒤로"
            className="-ml-3 grid size-11 place-items-center rounded-full md:hidden"
            onClick={() =>
              window.history.length > 1 ? router.back() : router.push(parent(path))
            }
          >
            <ChevronLeft className="size-6" />
          </Button>
        )}
        <Wordmark />
        <nav aria-label="주요 메뉴" className="hidden gap-7 md:flex">
          {MENU.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
              className={cn(
                "py-2 text-body font-medium whitespace-nowrap underline-offset-8 hover:underline",
                path.startsWith(href) && "font-bold",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <SearchForm className="ml-auto hidden w-full max-w-72 lg:block" />
        <Button
          asChild
          variant="plain"
          size="none"
          className="-mr-2 ml-auto grid size-11 place-items-center rounded-full lg:hidden"
        >
          <Link href="/courses" aria-label="클래스 찾기">
            <Search className="size-[22px]" />
          </Link>
        </Button>
        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            variant="plain"
            size="none"
            className="grid size-11 place-items-center rounded-full"
          >
            <Link href="/saved" aria-label={siteText.pages.saved}>
              <Heart className="size-[22px]" />
            </Link>
          </Button>
          {me ? (
            <Button asChild variant="outline" size="lg">
              <Link href="/account/courses">{siteText.pages["my-courses"]}</Link>
            </Button>
          ) : null}
          {sampleCourse ? null : (
            <Button asChild variant={me ? "ghost" : "outline"} size="lg">
              <Link href={me ? "/account" : "/login"}>
                {me ? siteText.pages.account : siteText.pages.login}
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

/** 클래스 찾기. 결과는 `/courses?search=` 로 이어진다. */
export function SearchForm({
  defaultValue = "",
  className,
}: {
  defaultValue?: string;
  className?: string;
}) {
  const router = useRouter();
  return (
    <form
      role="search"
      className={cn("relative", className)}
      onSubmit={(event) => {
        event.preventDefault();
        const word = String(
          new FormData(event.currentTarget).get("search") ?? "",
        ).trim();
        router.push(word ? `/courses?search=${encodeURIComponent(word)}` : "/courses");
      }}
    >
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2"
      />
      <Input
        key={defaultValue}
        name="search"
        type="search"
        aria-label="클래스 찾기"
        placeholder="배우고 싶은 것"
        maxLength={60}
        defaultValue={defaultValue}
        enterKeyHint="search"
        className="h-11 rounded-full border-transparent bg-muted pl-11 text-body"
      />
    </form>
  );
}
