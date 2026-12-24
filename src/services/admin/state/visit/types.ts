import type { Query } from '@comwit/state'
import type { VisitItem, VisitList } from '@/services/admin/api/visit'

export type { VisitDay, VisitItem, VisitSummary } from '@/services/admin/api/visit'

export type VisitArgs = { date: string | null; page: number }
export type VisitState = {
  list: Query<VisitList, VisitArgs>
  date: string | null
  page: number
  isSaving: boolean
}
export type VisitActions = {
  filter(date: string | null): void
  setPage(page: number): void
  remove(item: VisitItem): Promise<void>
  /** 신청 전체를 CSV 파일로 받는다. */
  download(): Promise<void>
}
