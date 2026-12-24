import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { SETUP_PROMPT } from '@/lib/setup-prompt'
import { sampleData } from '@/lib/sample-site'
import {
  brandsOn,
  dayLabel,
  dayParts,
  daySlots,
  dotRange,
  isOn,
  isOpenSlot,
  nowInKorea,
  siteContentSchema,
  siteCopy,
  slotEnd,
  slotTimes,
  visitSchema,
} from '@/lib/site'
import { wordFit } from '@/services/app/_components/poster-type'
import { samplePhotos } from '../scripts/seed/site'

const { content } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const files = Object.values(samplePhotos())
  expect(files.length).toBeGreaterThan(0)
  for (const file of files) {
    expect(existsSync(file), file).toBe(true)
    if (file.includes('/site/')) expect(existsSync(file.replace('.webp', '-s.webp')), file).toBe(true)
  }
  // 신청 정보는 행사가 끝난 뒤에 지운다.
  expect(content.visit.deleteAfter > content.days.at(-1)!.date).toBe(true)
})

it('날마다 만나는 브랜드가 있고, 없는 날을 가리키는 브랜드가 없다', () => {
  for (const index of content.days.keys()) expect(brandsOn(content, index).length).toBeGreaterThan(0)
  for (const brand of content.brands)
    expect(brand.days.every((index) => index < content.days.length), brand.name).toBe(true)
})

it('세팅 프롬프트가 어디서나 같은 글이고, 채울 빈칸이 줄마다 하나씩 있다', () => {
  // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
  for (const file of ['README.md', 'AGENTS.md'])
    expect(readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, ''), file).toContain(SETUP_PROMPT)
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':')).length
  expect(blanks).toBeGreaterThanOrEqual(5)
  expect(blanks).toBeLessThanOrEqual(8)
})

it('구간은 모두 이름이 있고, 끄거나 순서를 바꿀 수 있지만 빠지거나 겹칠 수는 없다', () => {
  for (const { kind } of content.sections) expect(siteCopy.sections[kind]).toBeTruthy()
  const turned = content.sections.toReversed().map((item) => ({ ...item, on: item.kind !== 'guide' }))
  const parsed = siteContentSchema.parse({ ...content, sections: turned })
  expect(isOn(parsed, 'guide')).toBe(false)
  expect(isOn(parsed, 'visit')).toBe(true)
  const [first, ...rest] = content.sections
  expect(siteContentSchema.safeParse({ ...content, sections: rest }).success).toBe(false)
  expect(
    siteContentSchema.safeParse({ ...content, sections: [first, first, ...rest.slice(1)] }).success,
  ).toBe(false)
})

const day = {
  ...content.days[0], date: '2030-05-03', open: '11:00', close: '13:00', capacity: 5, closed: ['12:00'],
}

it('날짜는 순서대로, 닫는 시간은 여는 시간보다 늦어야 저장된다', () => {
  const later = { ...day, date: '2030-05-04' }
  const ok = (days: (typeof day)[]) => siteContentSchema.safeParse({ ...content, days }).success
  expect(ok([day, later])).toBe(true)
  expect(ok([later, day])).toBe(false)
  expect(ok([day, day])).toBe(false)
  expect(ok([{ ...day, close: '11:00' }])).toBe(false)
  expect(ok([{ ...day, open: '11:10' }])).toBe(false)
})

it('여는 시간부터 30분 칸을 나누고 남은 자리를 센다', () => {
  expect(slotTimes(day)).toEqual(['11:00', '11:30', '12:00', '12:30'])
  expect(slotEnd('12:30')).toBe('13:00')
  const taken = [
    { date: day.date, time: '11:00', party: 3 },
    { date: day.date, time: '11:30', party: 9 },
    { date: '2030-05-04', time: '12:30', party: 5 },
  ]
  const mine = { date: day.date, time: '11:00', party: 2 }
  expect(daySlots(day, taken).map(({ left }) => left)).toEqual([2, 0, 5, 5])
  // 바꾸는 중에는 내가 잡은 자리까지 쓸 수 있다.
  expect(daySlots(day, taken, { mine })[0].left).toBe(4)
  expect(daySlots(day, [], { now: '2030-05-03T11:00' }).map(({ isClosed }) => isClosed)).toEqual([
    true, false, true, false,
  ])
  expect(isOpenSlot(day, '12:30', '2030-05-03T12:29')).toBe(true)
  expect(isOpenSlot(day, '12:30', '2030-05-03T12:30')).toBe(false)
  expect(isOpenSlot(day, '12:00', '2030-05-01T00:00')).toBe(false)
})

it('날짜와 시간을 한국 시간으로 쓴다', () => {
  expect(dayLabel('2027-04-09')).toBe('4월 9일 금요일')
  expect(dayParts('2027-04-11').short).toBe('Sun')
  expect(dotRange(['2027-04-30', '2027-05-01'])).toBe('4.30 – 5.1')
  expect(dotRange(['2027-04-30'])).toBe('4.30')
  // 한국 자정을 넘기면 다음 날이다.
  expect(nowInKorea(new Date('2027-05-08T14:59:59Z'))).toBe('2027-05-08T23:59')
  expect(nowInKorea(new Date('2027-05-08T15:00:00Z'))).toBe('2027-05-09T00:00')
})

it('어느 요일이든 글자 폭이 글꼴이 가진 범위 안에 있다', () => {
  for (const name of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const) {
    const stretch = parseFloat(String(wordFit(name).fontStretch))
    expect(stretch, name).toBeGreaterThanOrEqual(75)
    expect(stretch, name).toBeLessThanOrEqual(100)
  }
})

it('신청은 시간, 인원, 이름, 동의가 모두 있어야 한다', () => {
  const base = { date: '2030-05-03', time: '14:30', party: 2, name: ' 김손님 ', agreed: true }
  expect(visitSchema.parse(base)).toMatchObject({ name: '김손님', party: 2 })
  for (const wrong of [{ time: '' }, { party: 0 }, { party: 11 }, { name: ' ' }, { agreed: false }])
    expect(visitSchema.safeParse({ ...base, ...wrong }).success, JSON.stringify(wrong)).toBe(false)
})
