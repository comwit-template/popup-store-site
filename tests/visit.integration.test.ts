import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SiteContent, VisitInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: true }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
vi.mock('@/server/storage', () => ({ createPresignedUploadUrl: vi.fn() }))

import { sampleData } from '@/lib/sample-site'
import { visits } from '@/server/db/schema'
import { siteRepository, visitRepository } from '@/server/repository'
import { media } from '@/services/admin/api/media'
import { site as adminSite } from '@/services/admin/api/site'
import { visit as adminVisit } from '@/services/admin/api/visit'
import { site } from '@/services/app/api/site'
import { visit } from '@/services/app/api/visit'

// 견본의 날짜나 브랜드를 바꿔도 깨지지 않게 날짜와 자리는 여기서 정한다.
const [first] = sampleData.content.days
const content: SiteContent = {
  ...sampleData.content,
  days: [
    { ...first, date: '2030-05-03', open: '11:00', close: '20:00', capacity: 4, closed: ['15:00'] },
    { ...first, date: '2030-05-04', open: '11:00', close: '17:00', capacity: 4, closed: [] },
  ],
  visit: { ...sampleData.content.visit, maxParty: 4, deleteAfter: '2030-06-04' },
}
const input: VisitInput = {
  date: '2030-05-03', time: '14:30', party: 3, name: '김손님', agreed: true,
}
const page = { page: 1, limit: 30 }
const list = (date: string | null = null) => adminVisit.findAll({ date }, page)
let close: () => void
beforeEach(async () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2030-05-01T03:00:00Z') })
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(content)
})
afterEach(() => {
  close()
  vi.useRealTimers()
})

it('신청하고, 다시 열어 시간을 바꾸고, 취소할 수 있다', async () => {
  const { token, visit: ticket } = await visit.apply(input, null)
  expect(ticket).toMatchObject({ time: '14:30', party: 3, name: '김손님' })
  expect(ticket.code).toMatch(/^[A-HJ-NP-Z2-9]{5}$/)
  expect(await visit.find(token)).toEqual(ticket)
  expect(await visit.taken()).toEqual([{ date: '2030-05-03', time: '14:30', party: 3 }])

  const moved = await visit.apply({ ...input, date: '2030-05-04', time: '11:00', party: 1 }, token)
  // 바꿔도 열쇠와 번호는 그대로고, 전에 잡은 자리는 바로 빈다.
  expect(moved.token).toBe(token)
  expect(moved.visit.code).toBe(ticket.code)
  expect(await visit.taken()).toEqual([{ date: '2030-05-04', time: '11:00', party: 1 }])
  expect((await list()).total).toBe(1)

  await visit.cancel(token)
  expect(await visit.find(token)).toBeNull()
  expect(await visit.taken()).toEqual([])
})

it('자리가 모자라면 받지 않고, 내 자리 안에서는 인원을 늘릴 수 있다', async () => {
  const mine = await visit.apply(input, null)
  await expect(visit.apply({ ...input, party: 2 }, null)).rejects.toThrow('자리가 부족합니다')
  await visit.apply({ ...input, party: 4 }, mine.token)
  await expect(visit.apply({ ...input, party: 1 }, null)).rejects.toThrow('자리가 부족합니다')
  // 옮길 칸이 찼으면 전에 잡은 자리는 그대로다.
  await visit.apply({ ...input, time: '16:00', party: 4 }, null)
  await expect(visit.apply({ ...input, time: '16:00', party: 1 }, mine.token)).rejects.toThrow('부족합니다')
  expect(await visit.find(mine.token)).toMatchObject({ time: '14:30', party: 4 })
})

it('한꺼번에 눌러도 정한 인원을 넘지 않는다', async () => {
  const results = await Promise.allSettled(
    Array.from({ length: 12 }, (_, index) =>
      visit.apply({ ...input, party: 1, name: `손님${index}` }, null),
    ),
  )
  expect(results.filter(({ status }) => status === 'fulfilled')).toHaveLength(4)
  expect(await visit.taken()).toEqual([{ date: '2030-05-03', time: '14:30', party: 4 }])
})

it('없는 날, 칸이 아닌 시간, 쉬는 시간, 지난 시간은 받지 않는다', async () => {
  for (const wrong of [
    { date: '2030-05-05' },
    { time: '14:15' },
    { time: '20:00' },
    { time: '15:00' },
    { date: '2030-05-04', time: '17:00' },
  ])
    await expect(visit.apply({ ...input, ...wrong }, null), JSON.stringify(wrong)).rejects.toThrow('신청할 수 없습니다')
  vi.setSystemTime(new Date('2030-05-03T05:29:00Z'))
  await visit.apply({ ...input, party: 1 }, null)
  vi.setSystemTime(new Date('2030-05-03T05:30:00Z'))
  await expect(visit.apply({ ...input, party: 1 }, null)).rejects.toThrow('신청할 수 없습니다')
})

it('구간을 끄면 받지 않고, 한 번에 정한 인원까지만 받는다', async () => {
  await siteRepository.save({ ...content, visit: { ...content.visit, maxParty: 2 } })
  await expect(visit.apply(input, null)).rejects.toThrow('2명까지')
  await siteRepository.save({
    ...content,
    sections: content.sections.map((item) => (item.kind === 'visit' ? { ...item, on: false } : item)),
  })
  await expect(visit.apply(input, null)).rejects.toThrow('받지 않습니다')
})

it('열쇠를 DB에 그대로 두지 않고, 모르는 열쇠로는 볼 수도 바꿀 수도 없다', async () => {
  const { token } = await visit.apply({ ...input, party: 1 }, null)
  expect(JSON.stringify(await context.db!.select().from(visits))).not.toContain(token)
  const guess = 'x'.repeat(32)
  expect(await visit.find(guess)).toBeNull()
  expect(await visit.find("' or 1=1")).toBeNull()
  // 취소한 신청의 열쇠로 보내면 새 신청이 된다.
  const second = await visit.apply({ ...input, party: 1, name: '이손님' }, guess)
  expect(second.token).not.toBe(guess)
  expect((await list()).total).toBe(2)
})

it('관리자는 날마다 인원을 보고, 시간과 이름 순서로 찾는다', async () => {
  await visit.apply({ ...input, time: '16:00', party: 2, name: '하손님' }, null)
  await visit.apply({ ...input, time: '16:00', party: 1, name: '가손님' }, null)
  await visit.apply({ ...input, date: '2030-05-04', time: '11:00', party: 4, name: '나손님' }, null)
  const { items, summary } = await list()
  expect(items.map(({ name }) => name)).toEqual(['가손님', '하손님', '나손님'])
  expect(summary).toMatchObject({ visits: 3, party: 7 })
  // 18칸에서 쉬는 칸 하나를 뺀 17칸, 칸마다 4명.
  expect(summary.days).toMatchObject([
    { label: '5.3 Fri', visits: 2, party: 3, seats: 68 },
    { label: '5.4 Sat', visits: 1, party: 4, seats: 48 },
  ])
  expect((await list('2030-05-04')).items).toHaveLength(1)
  await adminVisit.remove(items[0].id)
  expect((await list()).total).toBe(2)
})

it('엑셀 파일에 모두 들어가고 이름이 수식으로 실행되지 않는다', async () => {
  await visit.apply({ ...input, party: 1, name: '=1+1' }, null)
  await visit.apply({ ...input, party: 1, name: '"따옴표"' }, null)
  const csv = await adminVisit.exportCsv()
  expect(csv.split('\r\n')).toHaveLength(3)
  expect(csv).toContain(`"'=1+1"`)
  expect(csv).toContain('"""따옴표"""')
})

it('지우기로 약속한 날이 지나면 사이트를 열 때 신청 정보가 모두 사라진다', async () => {
  await visit.apply(input, null)
  vi.setSystemTime(new Date('2030-06-04T14:59:00Z'))
  await site.find()
  expect(await visitRepository.totals()).toHaveLength(1)
  vi.setSystemTime(new Date('2030-06-04T15:00:00Z'))
  await site.find()
  expect(await visitRepository.totals()).toEqual([])
})

it('잘못된 내용과 한꺼번에 몰리는 장난 신청을 막는다', async () => {
  for (const wrong of [{ agreed: false }, { party: 0 }, { name: ' ' }, { time: '' }])
    await expect(visit.apply({ ...input, ...wrong } as VisitInput, null)).rejects.toThrow('다시 확인')
  const { token } = await visit.apply({ ...input, party: 1 }, null)
  vi.spyOn(visitRepository, 'countSince').mockResolvedValue(600)
  await expect(visit.apply({ ...input, party: 1 }, null)).rejects.toThrow('신청이 많습니다')
  // 이미 신청한 사람은 그때도 바꿀 수 있다.
  await visit.apply({ ...input, party: 2 }, token)
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { token } = await visit.apply(input, null)
  const id = (await list()).items[0].id
  context.admin = false
  for (const call of [
    () => list(),
    () => adminVisit.remove(id),
    () => adminVisit.exportCsv(),
    () => adminSite.find(),
    () => adminSite.save(content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect(await visit.find(token)).not.toBeNull()
})
