import type { SiteContent } from '@/lib/site'

export interface SiteAPI {
  /** 행사 내용. 아직 옮기지 않았으면 null. */
  find: () => Promise<SiteContent | null>
}
