'use client'

import Link from 'next/link'
import { dayParts, dotDay, siteCopy, type SectionKind } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import styles from './home.module.css'

/** 맨 위 한 줄. 이름과 날짜, 구간으로 가는 길. */
export function Strip({ kinds }: { kinds: SectionKind[] }) {
  const { event, days, place } = useContent()
  const visit = useVisit((state) => ({ ticket: state.ticket, isEditing: state.isEditing }))
  const [first, last] = [days[0].date, days.at(-1)!.date]
  return (
    <header className={styles.strip}>
      <h1>
        <Link href="#top">{event.name}</Link>
      </h1>
      <p>
        <time dateTime={first}>
          {dotDay(first)} {dayParts(first).short}
        </time>
        {first === last ? null : (
          <>
            {' – '}
            <time dateTime={last}>
              {dotDay(last)} {dayParts(last).short}
            </time>
          </>
        )}
      </p>
      <span className={styles.venue}>{place.name}</span>
      <nav aria-label="행사 메뉴">
        {kinds
          .filter((kind) => kind !== 'visit')
          .map((kind) => (
            <Link key={kind} href={`#${kind}`}>
              {siteCopy.sections[kind]}
            </Link>
          ))}
        {kinds.includes('visit') ? (
          <Link href="#visit" className={styles.stripAction}>
            {visit.isEditing ? '입장 시간 변경' : visit.ticket ? siteCopy.ticket : siteCopy.selectTime}
          </Link>
        ) : null}
      </nav>
    </header>
  )
}
