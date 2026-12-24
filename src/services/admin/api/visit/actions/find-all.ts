'use server'

import { dayParts, daySlots, dotDay, fullDayLabel } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { visitRepository, type PageRequest } from '@/server/repository'
import { openSite, ticketCode } from '@/server/site'
import type { VisitFilter, VisitList } from '../types'

const label = (date: string) => `${dotDay(date)} ${dayParts(date).short}`

async function _findAll(filter: VisitFilter, pageable: PageRequest): Promise<VisitList> {
  await requireAdmin()
  const content = await openSite()
  if (!content) throw new ActionError('행사 내용을 아직 옮기지 않았어요.')
  const [found, totals] = await Promise.all([
    visitRepository.findAll(filter, pageable),
    visitRepository.totals(),
  ])
  // 날짜를 바꾼 뒤에 남은 예전 날짜의 신청도 빠뜨리지 않는다.
  const dates = [...new Set([...content.days.map((day) => day.date), ...totals.map((row) => row.date)])].toSorted()
  const days = dates.map((date) => {
    const day = content.days.find((item) => item.date === date)
    const row = totals.find((item) => item.date === date)
    const open = day ? daySlots(day, []).filter((slot) => !slot.isClosed).length : 0
    return {
      date,
      label: label(date),
      visits: row?.visits ?? 0,
      party: row?.party ?? 0,
      seats: open * (day?.capacity ?? 0),
    }
  })
  return {
    ...found,
    items: found.items.map(({ id, tokenHash, name, party, date, time }) => ({
      id,
      code: ticketCode(tokenHash),
      name,
      party,
      date,
      dayLabel: label(date),
      time,
    })),
    summary: {
      days,
      visits: days.reduce((sum, day) => sum + day.visits, 0),
      party: days.reduce((sum, day) => sum + day.party, 0),
      deleteAfter: fullDayLabel(content.visit.deleteAfter),
    },
  }
}

export const findAll = createAction(_findAll)
