import Link from "next/link";
import { Button } from "@/lib/components/ui/button";

/** 견본에서 로그인·가입 주소로 바로 들어왔을 때 보여 준다. */
export function SampleNotice({ title }: { title: string }) {
  return (
    <main className="app-body wrap pt-10 md:pt-16">
      <h1 className="text-display-md">{title}</h1>
      <p className="mt-3 max-w-md text-body text-soft-foreground">
        지금은 견본이라 로그인과 결제가 없어요. 찜, 신청, 진도는 이 브라우저에만
        남아요.
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link href="/courses">클래스 둘러보기</Link>
      </Button>
    </main>
  );
}
