"use client";

import Link from "next/link";
import { useOrders } from "@/services/app/state/orders";
import { siteText } from "@/lib/ui-text";
import { Pager } from "@/lib/components/ui/pager";
import { EmptyState } from "@/lib/components/ui/empty-state";

// 읽는 상태: useOrders list(.suspend({ page })). 로그인 필요 — 거부되면 (app)/account/error.tsx. 돌아오면 캐시로 바로.

export function OrderList() {
  const orders = useOrders((state) => ({
    list: state.list.suspend({ page: state.page }),
    actions: state.actions,
  }));
  const list = orders.list;
  return (
    <>
      {list.isError ? (
        <p className="mt-8 text-body text-destructive">
          {list.error}{" "}
          <Link href="/login" className="underline">
            {siteText.pages["login"]}
          </Link>
        </p>
      ) : list.data.items.length === 0 ? (
        <EmptyState className="mt-8" title="아직 신청한 내역이 없어요" />
      ) : (
        <ul
          aria-busy={list.isFetching}
          className="mt-4 max-w-3xl md:mt-8">
          {list.data.items.map((order) => (
            <li key={order.id} className="border-b border-border">
              <Link
                href={`/account/orders/${order.id}`}
                className="flex items-center justify-between gap-6 py-5"
              >
                <span className="min-w-0">
                  <span className="block text-title-md break-keep md:text-title-lg">
                    {order.itemTitle}
                  </span>
                  <span className="mt-1 block text-body-sm text-soft-foreground">
                    {order.createdLabel} · {order.statusLabel}
                  </span>
                </span>
                <span className="shrink-0 text-body font-semibold">{order.totalLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Pager
        page={list.data.page}
        totalPages={list.data.totalPages}
        onChange={(page) => orders.actions.setPage(page)}
      />
    </>
  );
}
