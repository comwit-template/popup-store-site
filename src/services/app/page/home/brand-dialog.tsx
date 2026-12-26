'use client'

import { useState } from 'react'
import { XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/lib/components/ui/dialog'
import { dayLabel, isOn, siteCopy, type Brand } from '@/lib/site'
import { Picture, useContent } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import styles from './brands.module.css'
import { goTo } from './go-to'

/** 브랜드 하나. 사진과 파는 것, 나오는 날. */
export function BrandDialog({ brand, day, onClose }: {
  brand: Brand | null
  day: number | null
  onClose(): void
}) {
  // 닫히는 동안에도 내용이 남아 있게 마지막 브랜드를 들고 있는다.
  const [last, setLast] = useState(brand)
  if (brand && brand !== last) setLast(brand)
  const content = useContent()
  const visit = useVisit((state) => ({ actions: state.actions }))
  const first = content.days.findIndex((_, index) => last?.days.includes(index))
  const preferred = content.days[day ?? first]
  return (
    <Dialog open={brand !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent showCloseButton={false} glassVariant="frosted" className={styles.dialog}>
        {last ? (
          <>
            <Picture
              photo={last.photo}
              alt=""
              sizes="(min-width: 900px) 520px, 100vw"
              className={styles.shot}
            />
            <div className={styles.text}>
              <DialogTitle className={styles.name}>{last.name}</DialogTitle>
              <DialogDescription className={styles.body}>{last.body}</DialogDescription>
              {last.items.length ? (
                <dl className={styles.items}>
                  {last.items.map((item) => (
                    <div key={item.name}>
                      <dt>{item.name}</dt>
                      <dd>{item.price}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <p className={styles.when}>
                {last.days
                  .filter((index) => content.days[index])
                  .map((index) => (
                    <span key={index}>{dayLabel(content.days[index].date)}</span>
                  ))}
              </p>
              {preferred && isOn(content, 'visit') ? (
                <Button
                  variant="plain"
                  size="none"
                  className={styles.go}
                  onClick={() => {
                    visit.actions.showDate(preferred.date)
                    onClose()
                    // 창이 닫히며 화면 잠금이 풀린 다음 내려간다.
                    setTimeout(() => goTo('visit'), 260)
                  }}
                >
                  {siteCopy.selectTime}
                </Button>
              ) : null}
            </div>
            <Button
              variant="plain"
              size="none"
              aria-label="닫기"
              className={styles.close}
              onClick={onClose}
            >
              <XIcon />
            </Button>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
