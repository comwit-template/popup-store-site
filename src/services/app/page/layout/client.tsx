'use client'

import { useSite } from '@/services/app/state/site'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  // 실제 모드로 바꿨는데 견본을 옮기지 않은 경우뿐이다. open-site 스킬의 순서를 지키면 나오지 않는다.
  if (!site.content.data)
    return (
      <main className="grid min-h-dvh place-items-center bg-poster-red px-8 text-center text-poster-white">
        <h1 className="text-[24px] font-bold">행사를 준비하고 있어요</h1>
      </main>
    )
  return children
}
