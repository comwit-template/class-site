"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useOrders } from "@/services/app/state/orders";
import { siteText, courseText } from "@/lib/ui-text";
import { Skeleton } from "@/lib/components/ui/skeleton";

// 토스 successUrl/failUrl 핸들러가 `?payment=success|review|failed&order=<id>` 로 보낸다(server/course/handlers.ts).
// 읽는 상태: useSearchParams(Suspense 필수) + useOrders detail(.load(order)) — order 가 있을 때만.
const MESSAGES = {
  success: "결제가 끝났어요. 바로 들을 수 있어요.",
  review: "결제를 확인하고 있어요. 잠시 뒤 신청 내역에서 확인해 주세요.",
  failed: "결제가 끝나지 않았어요. 다시 시도해 주세요.",
} as const;
export default function CheckoutResult() {
  return (
    <main className="app-body wrap pt-5 md:pt-12">
      <h1 className="text-[22px] font-bold tracking-tight md:text-[28px]">
        {siteText.pages["checkout-result"]}
      </h1>
      <Suspense fallback={<ResultBones />}>
        <ResultBody />
      </Suspense>
    </main>
  );
}

function ResultBody() {
  const params = useSearchParams();
  const payment = params.get("payment");
  const orderId = params.get("order");
  const orders = useOrders((state) => ({
    detail: orderId ? state.detail.load(orderId) : state.detail,
  }));
  const message =
    payment && payment in MESSAGES
      ? MESSAGES[payment as keyof typeof MESSAGES]
      : "결제 결과를 찾지 못했어요.";
  const order = orderId ? orders.detail.data : null;
  return (
    <>
      <p className="mt-6 text-body">{message}</p>
      {orderId ? (
        orders.detail.isError ? (
          <p className="mt-4 text-body-sm text-destructive">
            {orders.detail.error}
          </p>
        ) : orders.detail.isLoading || !order ? (
          <ResultBones />
        ) : (
          <section className="mt-4">
            <p className="text-body-sm text-muted-foreground">
              {order.displayNumber} · {order.itemTypeLabel}
            </p>
            <p className="text-title-md">{order.itemTitle}</p>
            <p className="text-body">
              {order.totalLabel} · {order.statusLabel} · {order.paymentLabel}
            </p>
            <p className="mt-3 flex gap-3 text-body-sm">
              {order.enrollmentId && order.courseId ? (
                <Link href={`/learn/${order.courseId}`} className="underline">
                  {siteText.pages["learn"]}
                </Link>
              ) : null}
              {order.purchaseId ? (
                <Link href="/account/products" className="underline">
                  {siteText.pages["my-products"]}
                </Link>
              ) : null}
              <Link href={`/account/orders/${order.id}`} className="underline">
                {siteText.pages["order-detail"]}
              </Link>
            </p>
          </section>
        )
      ) : null}
      <p className="mt-8 flex gap-3 text-body-sm">
        <Link href="/account/orders" className="underline">
          {siteText.pages["orders"]}
        </Link>
        <Link href="/courses" className="underline">
          {siteText.pages["courses"]}
        </Link>
      </p>
    </>
  );
}

/** 결과 본문 뼈대 — 쿼리스트링을 읽는 동안과 주문을 처음 받는 동안 같은 자리를 잡는다. */
function ResultBones() {
  return (
    <div aria-busy="true" className="mt-4 space-y-2">
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="mt-4 h-9 w-36" />
    </div>
  );
}
