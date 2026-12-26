"use client";

import Link from "next/link";
import { useEnrollments } from "@/services/app/state/enrollments";
import { siteInfo } from "@/lib/site-info";
import { siteText, courseText } from "@/lib/ui-text";

export { CertificateSkeleton } from "./skeleton";

// 읽는 상태: useEnrollments certificate(.suspend(certificateId)). 로그인 필요(본인 수료증만) —
// 첫 응답 전에는 라우트의 CertificateSkeleton, 캐시 없이 받은 거부는 (app)/account/error.tsx.
export default function Certificate({ certificateId }: { certificateId: string }) {
  const enrollments = useEnrollments((state) => ({
    certificate: state.certificate.suspend(certificateId),
  }));
  const query = enrollments.certificate;
  const certificate = query.data;
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {siteText.pages["certificate"]}
      </h1>
      {query.isError ? (
        <p className="mt-8 text-body text-destructive">
          {query.error}{" "}
          <Link href="/login" className="underline">
            {siteText.pages["login"]}
          </Link>
        </p>
      ) : !certificate ? (
        <p className="mt-8 text-body text-muted-foreground">{courseText.empty}</p>
      ) : (
        <article className="mt-6 max-w-2xl rounded-card border-2 border-foreground px-6 py-10 text-center md:mt-9 md:px-12 md:py-16">
          <img src="/brand/wordmark.svg" alt={siteInfo.name} width="124" height="32" className="mx-auto h-8 w-auto" />
          <p className="mt-10 text-[28px] font-bold tracking-tight md:text-[36px]">
            {certificate.userName}
          </p>
          <p className="mt-3 text-[17px] leading-relaxed break-keep">
            <strong>{certificate.courseTitle}</strong>의 모든 차시를
            끝냈습니다.
          </p>
          <span className="mx-auto mt-10 grid size-20 -rotate-6 place-items-center rounded-full bg-sun text-body font-extrabold">
            수료
          </span>
          <p className="mt-10 text-body-sm text-soft-foreground">
            {certificate.issuedLabel}
            {certificate.instructorName ? ` · ${certificate.instructorName} 선생님` : null}
            {" · "}{certificate.totalDurationLabel}
            <br />
            {certificate.number}
          </p>
        </article>
      )}
      <p className="mt-8 text-body-sm">
        <Link href="/account/courses" className="underline">
          {siteText.pages["my-courses"]}
        </Link>
      </p>
    </main>
  );
}
