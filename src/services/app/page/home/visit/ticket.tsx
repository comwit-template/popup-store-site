'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { copyText } from '@/lib/copy-text'
import { dayLabel, dotDay, slotEnd, type VisitView } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { toneOf, useContent } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { goTo } from '../go-to'
import { DayArt } from '../posters'
import styles from './ticket.module.css'

/** 입장권. 그날 포스터를 작게 접은 것이고, 오른쪽 조각을 입구에서 보여 준다. */
export function Ticket({ ticket, canChange }: { ticket: VisitView; canChange: boolean }) {
  const { event, days, place } = useContent()
  const visit = useVisit((state) => ({
    token: state.token,
    isFresh: state.isFresh,
    actions: state.actions,
  }))
  const box = useRef<HTMLDivElement>(null)
  const { isFresh } = visit
  useEffect(() => {
    if (!isFresh) return
    box.current?.focus({ preventScroll: true })
    goTo('visit')
  }, [isFresh])
  // 주인이 날짜를 바꾸면 그날 포스터가 없을 수 있다. 입장권은 그대로 보여 준다.
  const index = days.findIndex((day) => day.date === ticket.date)
  return (
    <div className={styles.wrap}>
      <div
        ref={box}
        tabIndex={-1}
        className={styles.ticket}
        data-tone={toneOf(Math.max(0, index))}
        data-fresh={isFresh}
      >
        {index >= 0 ? (
          <div className={styles.picture}>
            <DayArt day={days[index]} />
          </div>
        ) : null}
        <div className={styles.stub}>
          <p className={styles.event}>
            <span>{event.name}</span>
            <span>{ticket.code}</span>
          </p>
          <h2 className={styles.time}>
            <span className="sr-only">내 입장권, {dayLabel(ticket.date)} </span>
            <span>{dotDay(ticket.date)}</span> <span>{ticket.time}</span>
          </h2>
          <dl>
            <div>
              <dt>이름</dt>
              <dd>{ticket.name}</dd>
            </div>
            <div>
              <dt>인원</dt>
              <dd>{ticket.party}명</dd>
            </div>
            <div>
              <dt>들어오는 시간</dt>
              <dd className={styles.hours}>
                {ticket.time} – {slotEnd(ticket.time)}
              </dd>
            </div>
            <div>
              <dt>장소</dt>
              <dd>{place.address}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className={styles.actions}>
        {canChange ? (
          <>
            <Button variant="plain" size="none" onClick={() => visit.actions.edit(true)}>
              시간 바꾸기
            </Button>
            <Button variant="plain" size="none" onClick={() => visit.actions.cancel()}>
              신청 취소
            </Button>
          </>
        ) : null}
        {sampleSite ? null : (
          <Button
            variant="plain"
            size="none"
            onClick={() =>
              copyText(
                `${location.origin}${location.pathname}#ticket=${visit.token}`,
                '입장권 주소를 복사했어요. 이 주소로는 누구나 바꿀 수 있어요.',
              )
            }
          >
            입장권 주소 복사
          </Button>
        )}
        <p>
          {sampleSite
            ? '견본이라 이 브라우저에만 남아 있고 실제로 접수되지 않아요.'
            : '이 휴대폰에서 사이트를 다시 열면 입장권이 나와요.'}
        </p>
      </div>
    </div>
  )
}
