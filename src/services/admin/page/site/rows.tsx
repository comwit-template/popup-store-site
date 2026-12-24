'use client'

import { ArrowDownIcon, ArrowUpIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { LongText } from './fields'

type Row = { label: string; body: string }

/** 한 줄에 하나씩 ‘이름: 설명’. 표를 채우지 않고 글로 적는다. */
export function LabeledRows({
  label,
  example,
  rows,
  max,
  onChange,
}: {
  label: string
  example: string
  rows: Row[]
  max: number
  onChange(rows: Row[]): void
}) {
  return (
    <LongText
      label={label}
      value={rows.map((row) => `${row.label}: ${row.body}`).join('\n')}
      hint={`한 줄에 하나씩 ‘${example}: 설명’처럼 적어 주세요. ${max}줄까지 나와요.`}
      rows={5}
      onChange={(text) =>
        onChange(
          text
            .split('\n')
            .slice(0, max)
            .map((row) => {
              const [name, ...body] = row.split(':')
              return { label: name.trim(), body: body.join(':').replace(/^ /, '') }
            }),
        )
      }
    />
  )
}

export const moved = <T,>(list: T[], from: number, to: number) => {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

/** 위아래로 옮기는 단추 두 개. */
export function MoveButtons({
  name,
  index,
  last,
  onMove,
}: {
  name: string
  index: number
  last: number
  onMove(to: number): void
}) {
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-11"
        aria-label={`${name} 위로`}
        disabled={index === 0}
        onClick={() => onMove(index - 1)}
      >
        <ArrowUpIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="size-11"
        aria-label={`${name} 아래로`}
        disabled={index === last}
        onClick={() => onMove(index + 1)}
      >
        <ArrowDownIcon />
      </Button>
    </>
  )
}
