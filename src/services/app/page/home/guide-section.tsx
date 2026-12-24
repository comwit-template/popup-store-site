'use client'

import { siteCopy } from '@/lib/site'
import { Picture, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function GuideSection() {
  const { guide } = useContent()
  return (
    <div className={styles.guide} data-photo={guide.photo !== null}>
      {guide.photo ? (
        <Picture photo={guide.photo} alt="" sizes="(min-width: 900px) 50vw, 100vw" />
      ) : null}
      <div>
        <h2>{siteCopy.sections.guide}</h2>
        <dl className={styles.rows}>
          {guide.rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
