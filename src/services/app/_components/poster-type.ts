import type { CSSProperties } from 'react'
import type { Weekday } from '@/lib/site'

/** 하루의 색. 벽돌색, 흰색, 검정이 차례로 돌아온다. */
export const toneOf = (index: number) => (['red', 'white', 'black'] as const)[index % 3]

/**
 * 리그 고딕에서 글자 크기 1 일 때 획이 시작하는 자리와 획의 폭.
 * 앞 두 칸은 가장 좁게(75%), 뒤 두 칸은 가장 넓게(100%) 썼을 때다.
 */
const INK: Record<Weekday, [number, number, number, number]> = {
  Mon: [0.02, 0.706, 0.04, 1.027],
  Tue: [0.01, 0.61, 0.01, 0.858],
  Wed: [0.007, 0.749, 0.015, 1.077],
  Thu: [0.01, 0.638, 0.01, 0.92],
  Fri: [0.02, 0.466, 0.04, 0.629],
  Sat: [0.002, 0.643, 0.018, 0.866],
  Sun: [0.002, 0.666, 0.018, 0.913],
}
/** 모든 요일을 이 폭에 맞춘다. posters.module.css 의 글자 크기 계산과 같은 값이다. */
const TARGET = 0.666

/**
 * 어느 요일이든 높이와 폭이 똑같아지는 글자 폭. 짧은 Fri 는 가장 넓게 쓰고 자간을 조금 벌리고,
 * 긴 Mon, Wed 는 가장 좁게 쓰고 옆으로 조금 줄인다.
 */
export function wordFit(day: Weekday): CSSProperties {
  const [narrowStart, narrow, wideStart, wide] = INK[day]
  const at = Math.min(1, Math.max(0, (TARGET - narrow) / (wide - narrow)))
  const ink = narrow + (wide - narrow) * at
  const squeeze = Math.min(1, TARGET / ink)
  return {
    fontStretch: `${(75 + 25 * at).toFixed(1)}%`,
    letterSpacing: ink < TARGET ? `${((TARGET - ink) / 2).toFixed(4)}em` : undefined,
    marginLeft: `${(-squeeze * (narrowStart + (wideStart - narrowStart) * at)).toFixed(4)}em`,
    scale: squeeze < 1 ? `${squeeze.toFixed(3)} 1` : undefined,
  }
}

/** 이름 한 줄의 대략적인 폭(글자 크기 1 기준). 영문은 좁고 한글은 네모에 가깝다. */
export const nameWidth = (name: string) =>
  [...name].reduce((sum, letter) => sum + (letter.charCodeAt(0) < 0x250 ? 0.272 : 0.9), 0)
