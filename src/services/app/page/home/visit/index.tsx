'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, siteCopy } from '@/lib/site'
import { toneOf, useContent, useNow } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { goTo } from '../go-to'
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
    actions: state.actions,
  }))
  const showingTicket = Boolean(visit.ticket && !visit.isEditing)
  const wasShowingTicket = useRef(showingTicket)
  useEffect(() => {
    // 포스터에서 시간을 고르면 신청서로 바로 이동하므로 시간표로 되돌리지 않는다.
    if (wasShowingTicket.current && !showingTicket && !visit.picked) goTo('visit')
    wasShowingTicket.current = showingTicket
  }, [showingTicket, visit.picked])
  const last = days.at(-1)!
  const isOver = now !== null && now >= `${last.date}T${last.close}`
  if (visit.ticket && !visit.isEditing) return <Ticket ticket={visit.ticket} canChange={!isOver} />
  const index = days.findIndex((day) => day.date === visit.picked?.date)
  return (
    <div aria-busy={!visit.isReady}>
      <div className={styles.head}>
        <h2>{visit.isEditing ? '입장 시간 변경' : siteCopy.sections.visit}</h2>
        <p>{isOver ? `${dayLabel(last.date)}에 행사를 마쳤습니다.` : settings.note}</p>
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
              <div className={styles.empty}>
                입장 시간을 선택해 주세요.
                {visit.isEditing ? (
                  <Button
                    variant="plain"
                    size="none"
                    className={styles.back}
                    onClick={() => visit.actions.edit(false)}
                  >
                    내 입장권으로 돌아가기
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
