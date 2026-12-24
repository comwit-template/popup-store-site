import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { dayParts, dotDay, fullDayLabel, slotTimes } from '../../../src/lib/site'
import type { AdminVisitAPI, VisitItem } from '../../../src/services/admin/api/visit'

const { days, visit: settings } = sampleData.content
const label = (date: string) => `${dotDay(date)} ${dayParts(date).short}`

// 모두 지어낸 이름이다. [며칠째, 몇 번째 칸, 이름, 인원]
const people: [number, number, string, number][] = [
  [0, 0, '남기율', 2],
  [0, 0, '한지우', 1],
  [0, 3, '오도윤', 4],
  [0, 7, '배수안', 2],
  [1, 0, '고은재', 3],
  [1, 0, '류가온', 2],
  [1, 0, '정하람', 1],
  [1, 2, '윤이든', 2],
  [1, 7, '문시아', 4],
  [2, 1, '서다온', 2],
  [2, 4, '차해린', 1],
]
const samples = (): VisitItem[] =>
  people
    .filter(([at]) => days[at])
    .map(([at, slot, name, party], index) => {
      const { date } = days[at]
      const times = slotTimes(days[at])
      return {
        id: String(index),
        code: ['A7K2M', 'P4XRD', 'H8WNC', 'T3FJQ', 'K6BVZ', 'M2GYS', 'R9DLE', 'C5UHA', 'W7QTP', 'F4NKX', 'Y8JBR'][index],
        name,
        party,
        date,
        dayLabel: label(date),
        time: times[slot % times.length],
      }
    })
let rows = samples()

export const visit = {
  findAll: fn<AdminVisitAPI['findAll']>(),
  remove: fn<AdminVisitAPI['remove']>(),
  exportCsv: fn<AdminVisitAPI['exportCsv']>(async () => '"이름"'),
} satisfies AdminVisitAPI

export function resetVisits(initial = samples()) {
  rows = initial
  const sum = (list: VisitItem[]) => list.reduce((total, item) => total + item.party, 0)
  visit.findAll.mockReset().mockImplementation(async ({ date }, { page, limit }) => {
    const items = rows.filter((item) => date === null || item.date === date)
    return {
      items,
      total: items.length,
      page,
      limit,
      totalPages: Math.ceil(items.length / limit),
      summary: {
        days: days.map((day) => {
          const list = rows.filter((item) => item.date === day.date)
          return {
            date: day.date,
            label: label(day.date),
            visits: list.length,
            party: sum(list),
            seats: (slotTimes(day).length - day.closed.length) * day.capacity,
          }
        }),
        visits: rows.length,
        party: sum(rows),
        deleteAfter: fullDayLabel(settings.deleteAfter),
      },
    }
  })
  visit.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
