'use client'

import { Button } from '@/lib/components/ui/button'
import { daySlots, slotEnd, type EventDay } from '@/lib/site'
import { useNow } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import styles from './visit.module.css'

/** 하루의 30분 칸. 누르면 그 시간이 신청서에 들어간다. */
export function SlotGrid({
  day,
  compact,
  onPicked,
}: {
  day: EventDay
  /** 포스터 안에서는 시간만 보인다. */
  compact?: boolean
  onPicked?(): void
}) {
  const now = useNow()
  const visit = useVisit((state) => ({
    taken: state.taken.load(),
    picked: state.picked,
    ticket: state.ticket,
    actions: state.actions,
  }))
  const isKnown = visit.taken.isSuccess
  return (
    <div className={styles.slots} data-compact={compact} aria-busy={!isKnown}>
      {daySlots(day, visit.taken.data, { mine: visit.ticket, now }).map(({ time, left, isClosed }) => {
        const isFull = isKnown && left === 0
        const isPicked = visit.picked?.date === day.date && visit.picked?.time === time
        const seats = isClosed ? '쉬는 시간' : isFull ? '마감' : isKnown ? `${left}자리` : '\u00a0'
        return (
          <Button
            key={time}
            variant="plain"
            size="none"
            aria-pressed={isPicked}
            aria-label={`${time}부터 ${slotEnd(time)}까지, ${isClosed || isFull ? '신청할 수 없음' : `남은 자리 ${left}`}`}
            disabled={isClosed || isFull}
            onClick={() => {
              visit.actions.pick({ date: day.date, time })
              onPicked?.()
            }}
          >
            <strong>{time}</strong>
            {compact ? null : <span>{seats}</span>}
          </Button>
        )
      })}
    </div>
  )
}
