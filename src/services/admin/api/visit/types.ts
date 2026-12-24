import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminVisitAPI {
  findAll: (filter: VisitFilter, pageable: PageRequest) => Promise<VisitList>
  /** 신청과 이름을 완전히 지운다. */
  remove: (id: string) => Promise<void>
  /** 엑셀에서 바로 열리는 CSV. 모든 신청이 들어간다. */
  exportCsv: () => Promise<string>
}

export type VisitFilter = { date: string | null }
export type VisitItem = {
  id: string
  code: string
  name: string
  party: number
  /** YYYY-MM-DD */
  date: string
  /** 4.9 Fri */
  dayLabel: string
  time: string
}
export type VisitDay = {
  date: string
  /** 4.9 Fri */
  label: string
  visits: number
  party: number
  /** 그날 받을 수 있는 인원을 모두 합친 수. */
  seats: number
}
export type VisitSummary = {
  days: VisitDay[]
  visits: number
  party: number
  /** 모두 지우는 날. */
  deleteAfter: string
}
export type VisitList = Pageable<VisitItem> & { summary: VisitSummary }
