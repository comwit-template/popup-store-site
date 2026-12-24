'use client'

import { Button } from '@/lib/components/ui/button'
import { TextField } from '@/lib/components/ui/text-field'
import { TimePicker } from '@/lib/components/ui/time-picker'
import { DAY_LIMIT, dayLabel, slotTimes, type EventDay } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'
import { TextInput } from './fields'

const nextDate = (date: string) => {
  const at = new Date(`${date}T00:00:00Z`)
  at.setUTCDate(at.getUTCDate() + 1)
  return at.toISOString().slice(0, 10)
}

/** 포스터 한 장이 하루다. */
export function DayList({ days, onChange }: { days: EventDay[]; onChange(days: EventDay[]): void }) {
  const replace = (index: number, change: Partial<EventDay>) =>
    onChange(days.map((day, i) => (i === index ? { ...day, ...change } : day)))
  return (
    <>
      <div className="divide-y divide-border">
        {days.map((day, index) => (
          <div key={index} className="grid gap-6 py-6 first:pt-0 sm:grid-cols-[150px_1fr]">
            <PhotoField
              label={`${index + 1}일째 물건`}
              image={day.photo}
              shape="object"
              className="max-sm:max-w-[150px]"
              onChange={(photo) => replace(index, { photo })}
            />
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="날짜" type="date" value={day.date} required onChange={(date) => replace(index, { date })} />
                <TextInput label="그날의 주제" value={day.title} max={20} required onChange={(title) => replace(index, { title })} />
                <TextField label="여는 시간" required>
                  <TimePicker value={day.open} onChange={(open) => replace(index, { open })} />
                </TextField>
                <TextField label="닫는 시간" required>
                  <TimePicker value={day.close} onChange={(close) => replace(index, { close })} />
                </TextField>
                <TextInput
                  label="30분마다 들어올 수 있는 인원"
                  type="number"
                  value={String(day.capacity)}
                  required
                  onChange={(value) => replace(index, { capacity: Number(value) })}
                />
                <TextInput label="물건 설명" value={day.photoLabel} max={40} required hint="사진을 못 보는 손님에게 읽어 줘요." onChange={(photoLabel) => replace(index, { photoLabel })} />
              </div>
              <fieldset>
                <legend className="text-label font-semibold">신청을 받지 않는 시간</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {slotTimes(day).map((time) => {
                    const isClosed = day.closed.includes(time)
                    return (
                      <Button
                        key={time}
                        variant={isClosed ? 'default' : 'outline'}
                        aria-pressed={isClosed}
                        aria-label={`${dayLabel(day.date)} ${time} 쉬기`}
                        onClick={() =>
                          replace(index, {
                            closed: isClosed
                              ? day.closed.filter((item) => item !== time)
                              : [...day.closed, time].toSorted(),
                          })
                        }
                      >
                        {time}
                      </Button>
                    )
                  })}
                </div>
              </fieldset>
              {days.length > 1 ? (
                <Button
                  variant="ghost"
                  className="text-destructive-strong"
                  onClick={() => onChange(days.filter((_, i) => i !== index))}
                >
                  이날 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <p className="text-body-sm text-muted-foreground">
        물건 사진은 배경을 지운 세로 PNG나 WebP가 가장 잘 어울려요.
      </p>
      {days.length < DAY_LIMIT ? (
        <Button
          variant="outline"
          onClick={() => {
            const last = days.at(-1)!
            onChange([...days, { ...last, date: nextDate(last.date), closed: [] }])
          }}
        >
          하루 더 넣기
        </Button>
      ) : null}
    </>
  )
}
