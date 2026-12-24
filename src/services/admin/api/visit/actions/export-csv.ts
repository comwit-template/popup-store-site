'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { visitRepository } from '@/server/repository'
import { openSite, ticketCode } from '@/server/site'

const LIMIT = 200
/** 따옴표를 지키고, 이름이 수식으로 실행되지 않게 한다. */
const cell = (value: string | number) => {
  const text = String(value)
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`
}

async function _exportCsv(): Promise<string> {
  await requireAdmin()
  await openSite()
  const rows: (string | number)[][] = [['날짜', '시간', '번호', '이름', '인원']]
  for (let page = 1; ; page++) {
    const found = await visitRepository.findAll({ date: null }, { page, limit: LIMIT })
    for (const item of found.items)
      rows.push([item.date, item.time, ticketCode(item.tokenHash), item.name, item.party])
    if (page >= found.totalPages) break
  }
  return rows.map((row) => row.map(cell).join(',')).join('\r\n')
}

export const exportCsv = createAction(_exportCsv)
