'use client'

import { useSyncExternalStore } from 'react'
import { nowInKorea } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 60_000)
  return () => clearInterval(timer)
}

/** 지금(한국). 견본은 날짜가 지나도 신청해 볼 수 있게 null 이고, 첫 HTML 에서도 null 이다. */
export function useNow(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => (sampleSite ? null : nowInKorea()),
    () => null,
  )
}
