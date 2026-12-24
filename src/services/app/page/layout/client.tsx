'use client'

import { useUser, type User } from '@/services/app/state/user'
import { SiteFooter } from '@/services/app/_components/site-footer'
import { SiteHeader } from '@/services/app/_components/site-header'
import { TabBar } from '@/services/app/_components/tab-bar'

/**
 * AppLayoutClient Component
 *
 * App service client layout:
 * - Hydrate server-resolved basic user data before the first state read.
 * - Render app UI such as the header and navigation.
 *
 * Learner UI lives in the child page and shell components.
 */
export function AppLayoutClient({ children, initialUser }: {
  children: React.ReactNode
  initialUser: User | null
}) {
  // Do not subscribe to user state in this adapter; children own subscriptions and UI.
  // null is a successful confirmed anonymous result; do not skip it with hydrate(null).
  useUser.hydrate({ me: { data: initialUser } })

  return (
    <>
      <SiteHeader />
      {/* 내용을 기다리는 동안에도 꼬리말이 첫 화면으로 올라오지 않게 자리를 잡는다. */}
      <div className="min-h-dvh">{children}</div>
      <SiteFooter />
      <TabBar />
    </>
  )
}
