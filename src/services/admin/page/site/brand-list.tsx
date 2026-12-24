'use client'

import { useState } from 'react'
import { ChevronDownIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/lib/components/ui/collapsible'
import { dayParts, dotDay, type Brand, type EventDay } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'
import { LongText, TextInput } from './fields'
import { moved, MoveButtons } from './rows'

/** 새 브랜드의 사진은 바로 고를 수 있게 앞 브랜드의 것을 잠시 빌려 쓴다. */
const blank = (photo: Brand['photo']): Brand => ({
  name: '', kind: '', body: '', items: [{ name: '', price: '' }], days: [0], photo,
})

export function BrandList({
  brands,
  days,
  onChange,
}: {
  brands: Brand[]
  days: EventDay[]
  onChange(brands: Brand[]): void
}) {
  const [opened, setOpened] = useState<number | null>(null)
  const replace = (index: number, change: Partial<Brand>) =>
    onChange(brands.map((brand, i) => (i === index ? { ...brand, ...change } : brand)))
  return (
    <>
      <ul className="divide-y divide-border border-y border-border">
        {brands.map((brand, index) => {
          const name = brand.name || '새 브랜드'
          return (
            <li key={index}>
              <Collapsible
                open={opened === index}
                onOpenChange={(open) => setOpened(open ? index : null)}
              >
                <div className="flex items-center">
                  <CollapsibleTrigger className="group flex min-h-16 min-w-0 flex-1 cursor-pointer items-center gap-3 text-left">
                    <img
                      src={brand.photo.thumb ?? brand.photo.url}
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 object-cover"
                    />
                    <span className="min-w-0 flex-1 truncate text-body font-semibold">
                      {name}
                      <span className="ml-2 text-body-sm font-normal text-muted-foreground">
                        {brand.kind}
                      </span>
                    </span>
                    <ChevronDownIcon className="size-4 transition-transform group-data-[state=open]:rotate-180" />
                  </CollapsibleTrigger>
                  <MoveButtons
                    name={name}
                    index={index}
                    last={brands.length - 1}
                    onMove={(to) => {
                      setOpened(null)
                      onChange(moved(brands, index, to))
                    }}
                  />
                </div>
                <CollapsibleContent>
                  <div className="grid gap-6 pt-2 pb-8 sm:grid-cols-[180px_1fr]">
                    <PhotoField
                      label={`${name} 사진`}
                      image={brand.photo}
                      shape="square"
                      className="max-sm:max-w-[180px]"
                      onChange={(photo) => replace(index, { photo })}
                    />
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <TextInput label="이름" value={brand.name} max={24} required onChange={(value) => replace(index, { name: value })} />
                        <TextInput label="파는 것" value={brand.kind} max={16} required hint="예: 그릇" onChange={(kind) => replace(index, { kind })} />
                      </div>
                      <LongText label="소개" value={brand.body} max={160} rows={2} required onChange={(body) => replace(index, { body })} />
                      <LongText
                        label="물건과 가격"
                        value={brand.items.map((item) => (item.price ? `${item.name} / ${item.price}` : item.name)).join('\n')}
                        hint="한 줄에 하나씩 ‘물건 / 가격’처럼 적어 주세요. 6줄까지 나와요."
                        rows={3}
                        onChange={(text) =>
                          replace(index, {
                            items: text.split('\n').slice(0, 6).map((row) => {
                              const [item, ...price] = row.split('/')
                              return { name: price.length ? item.trimEnd() : item, price: price.join('/').replace(/^ /, '') }
                            }),
                          })
                        }
                      />
                      <fieldset>
                        <legend className="text-label font-semibold">나오는 날</legend>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {days.map((day, at) => {
                            const isOn = brand.days.includes(at)
                            return (
                              <Button
                                key={at}
                                variant={isOn ? 'default' : 'outline'}
                                aria-pressed={isOn}
                                onClick={() =>
                                  replace(index, {
                                    days: isOn
                                      ? brand.days.filter((item) => item !== at)
                                      : [...brand.days, at].toSorted(),
                                  })
                                }
                              >
                                {dotDay(day.date)} {dayParts(day.date).weekday}
                              </Button>
                            )
                          })}
                        </div>
                      </fieldset>
                      {brands.length > 1 ? (
                        <Button
                          variant="ghost"
                          className="text-destructive-strong"
                          onClick={() => {
                            setOpened(null)
                            onChange(brands.filter((_, i) => i !== index))
                          }}
                        >
                          <Trash2Icon />
                          {name} 빼기
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </li>
          )
        })}
      </ul>
      {brands.length < 40 ? (
        <Button
          variant="outline"
          onClick={() => {
            onChange([...brands, blank(brands[0].photo)])
            setOpened(brands.length)
          }}
        >
          브랜드 추가
        </Button>
      ) : null}
    </>
  )
}
