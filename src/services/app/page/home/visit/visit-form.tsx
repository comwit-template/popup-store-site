'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import {
  dayLabel,
  dayParts,
  daySlots,
  fullDayLabel,
  siteCopy,
  slotEnd,
  visitSchema,
  type VisitView,
} from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import { useVisit, type Pick } from '@/services/app/state/visit'
import styles from './visit.module.css'

const { consent } = siteCopy

/** 이름과 인원만 적는다. 바꾸는 중이면 전에 적은 내용으로 시작한다. */
export function VisitForm({ picked, ticket }: { picked: Pick; ticket: VisitView | null }) {
  const { days, visit: settings } = useContent()
  const visit = useVisit((state) => ({
    taken: state.taken.load(),
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const [party, setParty] = useState<number | null>(ticket?.party ?? null)
  const [name, setName] = useState(ticket?.name ?? '')
  const [agreed, setAgreed] = useState(ticket !== null)
  const [error, setError] = useState<string | null>(null)
  const day = days.find((item) => item.date === picked.date)!
  const left =
    daySlots(day, visit.taken.data, { mine: ticket }).find((slot) => slot.time === picked.time)
      ?.left ?? 0
  const message = error ?? visit.error

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = visitSchema.safeParse({ ...picked, party: party ?? undefined, name, agreed })
    const found = !parsed.success
      ? parsed.error.issues[0].message
      : parsed.data.party > left
        ? `이 시간에는 ${left}자리만 남았어요.`
        : null
    setError(found)
    if (parsed.success && !found) await visit.actions.apply(parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className={styles.form}>
      <p className={styles.chosen}>
        <span className="sr-only">
          {dayLabel(picked.date)} {picked.time}부터 {slotEnd(picked.time)}까지
        </span>
        <span aria-hidden="true">{dayParts(picked.date).short}</span>
        <span aria-hidden="true">{picked.time}</span>
      </p>
      <div className={styles.fields}>
        <fieldset className={styles.party}>
          <legend>몇 분이 오시나요?</legend>
          <div>
            {Array.from({ length: settings.maxParty }, (_, index) => index + 1).map((count) => (
              <Button
                key={count}
                variant="plain"
                size="none"
                aria-pressed={party === count}
                aria-label={`${count}명`}
                disabled={count > left}
                onClick={() => {
                  setParty(count)
                  setError(null)
                }}
              >
                {count}
              </Button>
            ))}
          </div>
        </fieldset>
        <label className={styles.name}>
          <span>이름</span>
          <Input
            bare
            value={name}
            maxLength={20}
            autoComplete="name"
            onChange={(event) => {
              setName(event.target.value)
              setError(null)
            }}
          />
        </label>
      </div>
      <div className={styles.confirm}>
        <label className={styles.agree}>
          <Checkbox
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              setError(null)
            }}
          />
          {consent.label}
        </label>
        <dl className={styles.consent}>
          {[...consent.rows, [consent.until, fullDayLabel(settings.deleteAfter)]].map(
            ([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ),
          )}
        </dl>
        {message ? (
          <p role="alert" className={styles.error}>
            {message}
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          className={styles.send}
          disabled={visit.isSending}
        >
          {visit.isSending ? '자리를 잡는 중…' : ticket ? '이 시간으로 바꾸기' : '입장권 받기'}
        </Button>
        {ticket ? (
          <Button
            variant="plain"
            size="none"
            className={styles.back}
            onClick={() => visit.actions.edit(false)}
          >
            바꾸지 않고 돌아가기
          </Button>
        ) : null}
        {sampleSite ? (
          <p className={styles.small}>견본이라 신청은 이 브라우저에만 남고 실제로 접수되지 않아요.</p>
        ) : null}
      </div>
    </form>
  )
}
