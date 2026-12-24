"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { sampleCourse } from "@/lib/course-mode";
import { siteText } from "@/lib/ui-text";

const LINKS = [
  { page: "my-courses", href: "/account/courses" },
  { page: "my-products", href: "/account/products" },
  { page: "orders", href: "/account/orders" },
  { page: "notices", href: "/notices" },
] as const;

// useUser 의 me 는 레이아웃 셸이 받은 값을 읽기만 한다(선택자에서 load 호출 금지).
export default function Account() {
  const user = useUser((state) => ({
    me: state.me.data,
    busy: state.isLoading,
    actions: state.actions,
  }));
  return (
    <main className="app-body mx-auto w-full max-w-md px-5 pt-5 md:pt-14">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {user.me ? user.me.name : siteText.pages.account}
      </h1>
      {user.me ? (
        <>
          <ul className="mt-5">
            {LINKS.map(({ page, href }) => (
              <li key={page} className="border-b border-border">
                <Link
                  href={href}
                  className="flex h-14 items-center justify-between text-[17px] font-medium"
                >
                  {siteText.pages[page]}
                  <ChevronRight aria-hidden className="size-5" />
                </Link>
              </li>
            ))}
          </ul>
          {sampleCourse ? (
            <p className="mt-6 text-body-sm break-keep text-soft-foreground">
              견본이라 로그인 없이 볼 수 있어요. 신청과 진도는 이 브라우저에만
              남아요.
            </p>
          ) : (
            <Button
              variant="ghost"
              className="mt-6 -ml-4"
              disabled={user.busy}
              onClick={() => void user.actions.signOut()}
            >
              로그아웃
            </Button>
          )}
        </>
      ) : (
        <div className="mt-6 flex gap-3">
          <Button asChild size="lg">
            <Link href="/login">{siteText.pages.login}</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/signup">{siteText.pages.signup}</Link>
          </Button>
        </div>
      )}
    </main>
  );
}
