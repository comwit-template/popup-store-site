'use client'

import { useState, type CSSProperties } from 'react'
import { Button } from '@/lib/components/ui/button'
import { brandsOn, dayParts, siteCopy, type Brand } from '@/lib/site'
import { Picture, useContent } from '@/services/app/_components'
import { BrandDialog } from './brand-dialog'
import styles from './brands.module.css'

/** 나오는 요일. 날마다 있으면 한마디로 줄인다. */
export function useBrandDays() {
  const { days } = useContent()
  return (brand: Brand) =>
    days.length > 1 && brand.days.length >= days.length
      ? siteCopy.everyDay
      : brand.days
          .filter((index) => days[index])
          .map((index) => dayParts(days[index].date).short)
          .join(' ')
}

export function BrandsSection() {
  const content = useContent()
  const { days, brands } = content
  const [day, setDay] = useState<number | null>(null)
  const [shown, setShown] = useState<Brand | null>(null)
  const daysOf = useBrandDays()
  const list = day === null ? brands : brandsOn(content, day)
  return (
    <>
      <div className={styles.head}>
        <h2>{siteCopy.sections.brands}</h2>
        {days.length > 1 ? (
          <div role="group" aria-label="요일 고르기" className={styles.filter}>
            {[null, ...days.keys()].map((index) => (
              <Button
                key={index ?? 'all'}
                variant="plain"
                size="none"
                aria-pressed={day === index}
                onClick={() => setDay(index)}
              >
                {index === null ? '전체' : dayParts(days[index].date).short}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
      <ul
        className={styles.grid}
        style={{ '--across': list.length < 5 ? Math.max(3, list.length) : 5 } as CSSProperties}
      >
        {list.map((brand) => (
          <li key={brand.name}>
            <Button variant="plain" size="none" onClick={() => setShown(brand)}>
              <Picture
                photo={brand.photo}
                alt={brand.items.map((item) => item.name).join(', ') || brand.kind}
                sizes="(min-width: 900px) 25vw, 50vw"
              />
              <span className={styles.caption}>
                <strong>{brand.name}</strong>
                <span>{brand.kind}</span>
                <em>{daysOf(brand)}</em>
              </span>
            </Button>
          </li>
        ))}
      </ul>
      <BrandDialog brand={shown} day={day} onClose={() => setShown(null)} />
    </>
  )
}
