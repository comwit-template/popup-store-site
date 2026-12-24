'use client'

import { useState, type CSSProperties } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, dayParts, dotDay } from '@/lib/site'
import { toneOf, useContent, wordFit } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { SlotGrid } from './slot-grid'
import styles from './visit.module.css'

/** 요일마다 한 칸씩. PC는 나란히, 휴대폰은 요일을 눌러 하루씩 본다. */
export function Timetable() {
  const { days } = useContent()
  const visit = useVisit((state) => ({ picked: state.picked }))
  const [chosen, setChosen] = useState<string | null>(null)
  // 요일을 직접 누르기 전에는 고른 시간의 요일을 보여 준다.
  const shown = chosen ?? visit.picked?.date ?? days[0].date
  return (
    <div className={styles.table} style={{ '--count': days.length } as CSSProperties}>
      {days.length > 1 ? (
        <div className={styles.tabs} role="group" aria-label="요일 고르기">
          {days.map((day, index) => (
            <Button
              key={day.date}
              variant="plain"
              size="none"
              data-tone={toneOf(index)}
              aria-pressed={day.date === shown}
              aria-label={dayLabel(day.date)}
              onClick={() => setChosen(day.date)}
            >
              {dayParts(day.date).short}
              <span>{dotDay(day.date)}</span>
            </Button>
          ))}
        </div>
      ) : null}
      {days.map((day, index) => {
        const { short } = dayParts(day.date)
        return (
          <div
            key={day.date}
            className={styles.day}
            data-tone={toneOf(index)}
            data-shown={day.date === shown}
          >
            <h3 aria-label={dayLabel(day.date)}>
              <span style={wordFit(short)}>{short}</span>
              <small>
                {dotDay(day.date)}
                <br />
                {day.open} – {day.close}
              </small>
            </h3>
            <SlotGrid day={day} />
          </div>
        )
      })}
    </div>
  )
}
