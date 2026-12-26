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
        ? `남은 자리는 ${left}석입니다. 인원이나 입장 시간을 변경해 주세요.`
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
          <legend>방문 인원 (최대 {settings.maxParty}명)</legend>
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
            autoComplete={sampleSite ? 'off' : 'name'}
            placeholder={sampleSite ? '가명을 입력해 주세요' : undefined}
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
        {sampleSite ? (
          <p className={styles.small}>
            입력한 정보는 이 브라우저에만 저장합니다. 주최 측에 전송하지 않으며 실제 신청은 접수하지 않습니다.
          </p>
        ) : (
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
        )}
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
          {visit.isSending
            ? '저장 중…'
            : ticket
              ? '변경 내용 저장'
              : sampleSite
                ? '체험용 입장권 받기'
                : '입장권 받기'}
        </Button>
        {ticket ? (
          <Button
            variant="plain"
            size="none"
            className={styles.back}
            onClick={() => visit.actions.edit(false)}
          >
            변경 없이 내 입장권으로 돌아가기
          </Button>
        ) : null}
      </div>
    </form>
  )
}
