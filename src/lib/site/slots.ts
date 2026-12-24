import { nowInKorea } from './day'

/** 방문 시간 한 칸의 길이(분). */
export const SLOT_MINUTES = 30

/** 칸을 나누는 데 필요한 것만. `index.ts` 의 EventDay 가 이 모양을 채운다. */
type Hours = { open: string; close: string }
type SlotDay = Hours & { date: string; capacity: number; closed: string[] }

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const clock = (at: number) =>
  `${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`

/** 여는 시간부터 닫는 시간까지 30분 칸. 마지막 칸은 닫기 30분 전이다. */
export function slotTimes({ open, close }: Hours): string[] {
  const times: string[] = []
  for (let at = minutes(open); at + SLOT_MINUTES <= minutes(close); at += SLOT_MINUTES)
    times.push(clock(at))
  return times
}

/** 예: 14:30 → 15:00 */
export const slotEnd = (time: string) => clock(minutes(time) + SLOT_MINUTES)

/** 한 칸에 이미 신청한 인원. */
export type Taken = { date: string; time: string; party: number }
export type Slot = {
  time: string
  /** 남은 자리. */
  left: number
  /** 이미 지난 시간이나 쉬는 시간. */
  isClosed: boolean
}

/**
 * 하루의 칸과 남은 자리. 바꾸는 중이면 내가 잡은 자리는 비어 있는 것으로 센다.
 * `now` 를 비우면 지난 시간을 막지 않는다(견본).
 */
export function daySlots(
  day: SlotDay,
  taken: Taken[],
  { mine, now }: { mine?: Taken | null; now?: string | null } = {},
): Slot[] {
  return slotTimes(day).map((time) => {
    const sum = taken
      .filter((item) => item.date === day.date && item.time === time)
      .reduce((total, item) => total + item.party, 0)
    const own = mine && mine.date === day.date && mine.time === time ? mine.party : 0
    return {
      time,
      left: Math.max(0, day.capacity - sum + own),
      isClosed: day.closed.includes(time) || Boolean(now && `${day.date}T${time}` <= now),
    }
  })
}

/** 서버가 받아도 되는 칸인지. 자리 수는 저장할 때 DB가 센다. */
export const isOpenSlot = (day: SlotDay, time: string, now = nowInKorea()) =>
  daySlots(day, [], { now }).some((slot) => slot.time === time && !slot.isClosed)
