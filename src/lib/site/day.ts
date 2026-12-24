/**
 * 날짜는 언제나 `YYYY-MM-DD`, 시간은 `HH:mm` 문자열이고 한국 시간이다.
 * 서버와 브라우저의 시간대가 달라도 같은 글자가 나오도록 Date 에는 UTC 로만 넣는다.
 */
const KOREAN = ['일', '월', '화', '수', '목', '금', '토'] as const
const ENGLISH = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
export type Weekday = (typeof ENGLISH)[number]

export function dayParts(date: string) {
  const at = new Date(`${date}T00:00:00Z`)
  return {
    year: at.getUTCFullYear(),
    month: at.getUTCMonth() + 1,
    day: at.getUTCDate(),
    weekday: KOREAN[at.getUTCDay()],
    /** 포스터에 크게 찍는 요일. */
    short: ENGLISH[at.getUTCDay()] as Weekday,
  }
}

/** 예: 4.9 */
export function dotDay(date: string) {
  const { month, day } = dayParts(date)
  return `${month}.${day}`
}

/** 예: 4월 9일 금요일 */
export function dayLabel(date: string) {
  const { month, day, weekday } = dayParts(date)
  return `${month}월 ${day}일 ${weekday}요일`
}

/** 예: 2027년 5월 11일 */
export function fullDayLabel(date: string) {
  const { year, month, day } = dayParts(date)
  return `${year}년 ${month}월 ${day}일`
}

/** 예: 4.9 – 4.11. 하루짜리 행사면 4.9 */
export function dotRange(dates: string[]) {
  const [first, last] = [dates[0], dates.at(-1)!]
  return first === last ? dotDay(first) : `${dotDay(first)} – ${dotDay(last)}`
}

/** 지금(한국). 날짜와 시간을 이은 글자라 그대로 앞뒤를 비교한다. 예: 2027-04-09T14:30 */
export function nowInKorea(now = new Date()) {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 16)
}
export const today = (now?: Date) => nowInKorea(now).slice(0, 10)
