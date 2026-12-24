'use client'

import { dayLabel, siteCopy } from '@/lib/site'
import { toneOf, useContent, useNow } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { Ticket } from './ticket'
import { Timetable } from './timetable'
import { VisitForm } from './visit-form'
import styles from './visit.module.css'

/** 시간을 고르고, 이름과 인원을 적고, 입장권을 받는 곳. 입장권이 있으면 입장권부터 보인다. */
export function VisitSection() {
  const { days, visit: settings } = useContent()
  const now = useNow()
  const visit = useVisit((state) => ({
    ticket: state.ticket,
    picked: state.picked,
    isEditing: state.isEditing,
    isReady: state.isReady,
  }))
  const last = days.at(-1)!
  const isOver = now !== null && now >= `${last.date}T${last.close}`
  if (visit.ticket && !visit.isEditing) return <Ticket ticket={visit.ticket} canChange={!isOver} />
  const index = days.findIndex((day) => day.date === visit.picked?.date)
  return (
    <div aria-busy={!visit.isReady}>
      <div className={styles.head}>
        <h2>{visit.isEditing ? '시간 바꾸기' : siteCopy.sections.visit}</h2>
        <p>{isOver ? `${dayLabel(last.date)}에 끝났어요.` : settings.note}</p>
      </div>
      {isOver ? null : (
        <>
          <Timetable />
          <div id="apply" className={styles.apply} data-tone={index < 0 ? undefined : toneOf(index)}>
            {visit.picked && index >= 0 ? (
              <VisitForm
                key={visit.isEditing ? 'edit' : 'new'}
                picked={visit.picked}
                ticket={visit.ticket}
              />
            ) : (
              <p className={styles.empty}>들어올 시간을 골라 주세요.</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
