'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, dayParts, isOn, siteCopy } from '@/lib/site'
import { toneOf, useContent } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { goTo } from './go-to'
import styles from './home.module.css'

/** 휴대폰에서 포스터를 지나면 아래에 붙는 세 가지 색. 요일로 돌아가거나 신청으로 간다. */
export function Dock({
  opened,
  onOpen,
}: {
  opened: number | null
  onOpen(index: number): void
}) {
  const content = useContent()
  const visit = useVisit((state) => ({ ticket: state.ticket, isEditing: state.isEditing }))
  const [isShown, setShown] = useState(false)
  useEffect(() => {
    const check = () => {
      const wall = document.getElementById('top')?.children[1]?.getBoundingClientRect()
      const apply = document.getElementById('visit')?.getBoundingClientRect()
      const isApplying = apply && apply.top < innerHeight * 0.6 && apply.bottom > innerHeight * 0.5
      setShown(Boolean(wall && wall.bottom < innerHeight && !isApplying))
    }
    check()
    addEventListener('scroll', check, { passive: true })
    addEventListener('resize', check)
    return () => {
      removeEventListener('scroll', check)
      removeEventListener('resize', check)
    }
  }, [])
  return (
    <div className={styles.dock} data-shown={isShown} inert={!isShown}>
      {content.days.map((day, index) => (
        <Button
          key={day.date}
          variant="plain"
          size="none"
          data-tone={toneOf(index)}
          aria-label={`${dayLabel(day.date)} 포스터`}
          onClick={() => {
            if (opened !== index) onOpen(index)
            goTo(`day-${index}`)
          }}
        >
          {dayParts(day.date).short}
        </Button>
      ))}
      {isOn(content, 'visit') ? (
        <Link href="#visit">{visit.isEditing ? '입장 시간 변경' : visit.ticket ? siteCopy.ticket : siteCopy.sections.visit}</Link>
      ) : null}
    </div>
  )
}
