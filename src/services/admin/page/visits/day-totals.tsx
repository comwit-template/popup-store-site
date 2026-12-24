'use client'

import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import type { VisitDay } from '@/services/admin/state/visit'

const tones = [
  'bg-poster-red text-poster-white',
  'bg-poster-white text-poster-black',
  'bg-poster-black text-poster-white',
]

/** 날마다 몇 명이 오는지. 손님 화면의 포스터와 같은 색이다. */
export function DayTotals({ days }: { days: VisitDay[] }) {
  return (
    <dl
      className="grid border border-border sm:grid-cols-[repeat(var(--count),1fr)]"
      style={{ '--count': days.length } as CSSProperties}
    >
      {days.map((day, index) => (
        <div
          key={day.date}
          className={cn(
            'flex items-end justify-between px-6 py-5 sm:block',
            tones[index % tones.length],
          )}
        >
          <dt className="font-poster text-[28px] leading-none">{day.label}</dt>
          <dd className="sm:mt-5">
            <span className="font-poster text-[64px] leading-none">{day.party}</span>
            <span className="ml-1.5 text-body-sm">명 / {day.seats}자리</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
