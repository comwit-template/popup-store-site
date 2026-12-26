'use client'

import { useState } from 'react'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { brandsOn, isOn, type Brand, type EventDay } from '@/lib/site'
import { Picture, useContent } from '@/services/app/_components'
import { BrandDialog } from './brand-dialog'
import styles from './posters.module.css'
import { goTo } from './go-to'
import { SlotGrid } from './visit/slot-grid'

/** 연 포스터 안쪽. 그날 만나는 브랜드와 비어 있는 시간. */
export function PosterPanel({ day, index }: { day: EventDay; index: number }) {
  const content = useContent()
  const [shown, setShown] = useState<Brand | null>(null)
  return (
    <div className={styles.inside}>
      <ul className={styles.names}>
        {brandsOn(content, index).map((brand) => (
          <li key={brand.name}>
            <Button variant="plain" size="none" onClick={() => setShown(brand)}>
              <Picture photo={brand.photo} alt="" sizes="100px" />
              <strong>{brand.name}</strong>
              <span>{brand.kind}</span>
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {isOn(content, 'visit') ? (
        <div className={styles.free}>
          <h2>입장 시간</h2>
          <SlotGrid day={day} compact onPicked={() => goTo('apply')} />
        </div>
      ) : null}
      <BrandDialog brand={shown} day={index} onClose={() => setShown(null)} />
    </div>
  )
}
