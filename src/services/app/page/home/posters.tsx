'use client'

import { useRef, type CSSProperties } from 'react'
import { PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, dayParts, dotDay, isOn, type EventDay } from '@/lib/site'
import { toneOf, useContent, wordFit } from '@/services/app/_components'
import styles from './posters.module.css'
import { PosterPanel } from './poster-panel'

/** 연 포스터가 차지하는 폭. 닫힌 포스터 한 장을 1 로 본다. */
const WIDE = 3.4

/** 틈 없이 붙은 포스터. 누른 요일이 넓어지며 그날의 브랜드와 빈 시간이 나온다. */
export function Posters({
  opened: chosen,
  onOpen,
}: {
  opened: number | null
  onOpen(index: number | null): void
}) {
  const { days } = useContent()
  const opened = days.length > 1 ? chosen : 0
  const wall = useRef<HTMLDivElement>(null)
  const share = (WIDE / (WIDE + days.length - 1)) * 100
  return (
    <div
      ref={wall}
      className={styles.wall}
      style={
        {
          '--count': days.length,
          '--cols': days.map((_, i) => (i === opened ? `${WIDE}fr` : '1fr')).join(' '),
          '--share': `${share}cqw`,
        } as CSSProperties
      }
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || opened === null || days.length < 2) return
        onOpen(null)
        wall.current?.querySelectorAll<HTMLElement>('[data-face]')[opened]?.focus()
      }}
    >
      {days.map((day, index) => (
        <Poster
          key={day.date}
          day={day}
          index={index}
          state={opened === null ? 'rest' : opened === index ? 'open' : 'shut'}
          // 하루짜리 행사는 처음부터 열려 있고 닫지 않는다.
          onToggle={days.length > 1 ? () => onOpen(opened === index ? null : index) : undefined}
        />
      ))}
    </div>
  )
}

function Poster({
  day,
  index,
  state,
  onToggle,
}: {
  day: EventDay
  index: number
  state: 'rest' | 'open' | 'shut'
  onToggle?(): void
}) {
  const isOpen = state === 'open'
  const hasVisit = isOn(useContent(), 'visit')
  const label = isOpen ? '닫기' : hasVisit ? '브랜드·시간 보기' : '브랜드 보기'
  const panel = `day-${index}-panel`
  return (
    <article
      id={`day-${index}`}
      className={styles.poster}
      data-tone={toneOf(index)}
      data-state={state}
      style={{ '--order': index } as CSSProperties}
    >
      <Button
        variant="plain"
        size="none"
        data-face
        className={styles.face}
        disabled={!onToggle}
        aria-expanded={isOpen}
        aria-controls={panel}
        aria-label={`${dayLabel(day.date)}, ${day.title}${onToggle ? '. ' + label : ''}`}
        onClick={onToggle}
      >
        <DayArt day={day} eager />
        <span className={styles.top}>
          <span>{dotDay(day.date)}</span>
          <span>
            {day.open} – {day.close}
          </span>
        </span>
        <span className={styles.foot}>
          <span>{day.title}</span>
          {onToggle ? (
            <span className={styles.toggle}>
              <span>{label}</span>
              <PlusIcon aria-hidden="true" />
            </span>
          ) : null}
        </span>
      </Button>
      <div id={panel} className={styles.panel} inert={!isOpen}>
        <PosterPanel day={day} index={index} />
      </div>
    </article>
  )
}

/** 요일 글자와 그 앞에 놓인 물건. 포스터와 입장권이 함께 쓴다. */
export function DayArt({ day, eager }: { day: EventDay; eager?: boolean }) {
  const { short } = dayParts(day.date)
  return (
    <span className={styles.art}>
      <span className={styles.word} style={wordFit(short)} aria-hidden="true">
        {short}
      </span>
      <img
        src={day.photo.url}
        srcSet={
          day.photo.thumb
            ? `${day.photo.thumb} ${Math.round((720 * day.photo.width) / day.photo.height)}w, ${day.photo.url} ${day.photo.width}w`
            : undefined
        }
        sizes="(min-width: 900px) 24vw, 60vw"
        width={day.photo.width}
        height={day.photo.height}
        alt={day.photoLabel}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        className={styles.object}
      />
    </span>
  )
}
