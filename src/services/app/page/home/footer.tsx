'use client'

import type { CSSProperties } from 'react'
import { Button } from '@/lib/components/ui/button'
import { copyText } from '@/lib/copy-text'
import { dayParts, dotRange } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { nameWidth, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function Footer() {
  const { event, days, contact, share, place } = useContent()

  /** 휴대폰에서는 보낼 앱을 고르고, 안 되면 주소를 복사한다. */
  async function send() {
    const url = location.origin + location.pathname
    if (navigator.share) {
      const sent = await navigator.share({ title: share.title, url }).then(
        () => true,
        (error: unknown) => error instanceof DOMException && error.name === 'AbortError',
      )
      if (sent) return
    }
    await copyText(url, '주소를 복사했어요.')
  }

  const handle = contact.instagram.replace(/^@/, '')
  return (
    <footer className={styles.footer}>
      <p className={styles.sign} style={{ '--name': nameWidth(event.name) } as CSSProperties}>
        {event.name}
      </p>
      <div className={styles.facts}>
        <p>
          {dayParts(days[0].date).year}. {dotRange(days.map((day) => day.date))}
          <br />
          {place.address}
        </p>
        <p>
          {contact.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : null}
          {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}
          {handle ? (
            <a href={`https://www.instagram.com/${handle}`} target="_blank" rel="noopener noreferrer">
              @{handle}
            </a>
          ) : null}
        </p>
        <p>
          {contact.host ? <>주최 {contact.host}</> : null}
          {sampleSite ? (
            <small>행사와 브랜드, 물건, 가격은 견본이고 사진은 AI로 만들었어요.</small>
          ) : null}
        </p>
        <Button variant="plain" size="none" onClick={send}>
          친구에게 보내기
        </Button>
      </div>
    </footer>
  )
}
