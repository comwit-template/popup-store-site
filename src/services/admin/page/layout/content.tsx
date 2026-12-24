'use client'

import { ClockIcon, PencilIcon, UserRoundCogIcon } from '@comwit/ui/icons'

import { adminRoutes } from '@/lib/admin-routes'
import { useAdminUser } from '@/services/admin/state/user'
import { AdminShell, type AdminNavGroup } from '@/services/admin/_components'

const navGroups: AdminNavGroup[] = [
  {
    label: '행사',
    items: [
      { label: '방문 신청', href: adminRoutes.dashboard, icon: ClockIcon },
      { label: '내용 고치기', href: adminRoutes.site, icon: PencilIcon },
    ],
  },
  {
    label: '설정',
    items: [{ label: '내 계정', href: adminRoutes.account, icon: UserRoundCogIcon }],
  },
]

const adminBrand = (
  <span className="flex items-center gap-3 text-title-md leading-none font-bold text-foreground">
    {/* 포스터 세 장 */}
    <span className="flex h-6 border border-poster-black" aria-hidden="true">
      <i className="w-2 bg-poster-red" />
      <i className="w-2 bg-poster-white" />
      <i className="w-2 bg-poster-black" />
    </span>
    행사 관리
  </span>
)

/** Keep user subscriptions and UI in children of the hydration adapter. */
export function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = useAdminUser((state) => ({
    me: state.me.data,
    actions: state.actions,
  }))

  async function handleSignOut() {
    await adminUser.actions.signOut()
  }

  if (!adminUser.me) return null

  return (
    <AdminShell
      brand={adminBrand}
      navGroups={navGroups}
      homeHref={adminRoutes.dashboard}
      onSignOut={handleSignOut}
    >
      {children}
    </AdminShell>
  )
}
