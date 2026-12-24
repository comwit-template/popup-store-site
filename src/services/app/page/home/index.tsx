'use client'

import { useEffect, useState } from 'react'
import { siteCopy, type SectionKind } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useVisit } from '@/services/app/state/visit'
import { BrandsSection } from './brands-section'
import { Dock } from './dock'
import { Footer } from './footer'
import { GuideSection } from './guide-section'
import styles from './home.module.css'
import { PlaceSection } from './place-section'
import { Posters } from './posters'
import { Strip } from './strip'
import { VisitSection } from './visit'

/** 구간을 더할 때는 `src/lib/site` 의 이름과 이 표에 한 줄씩 넣는다. 순서와 켜고 끄기는 내용이 정한다. */
const SECTIONS: Record<SectionKind, React.ComponentType> = {
  brands: BrandsSection,
  visit: VisitSection,
  guide: GuideSection,
  place: PlaceSection,
}

export default function HomePage() {
  const content = useContent()
  const [opened, setOpened] = useState<number | null>(null)
  const kinds = content.sections.filter(({ on }) => on).map(({ kind }) => kind)
  const { open } = useVisit((state) => ({ actions: state.actions })).actions
  useEffect(() => {
    void open()
  }, [open])
  return (
    <main className={styles.page} id="top">
      <Strip kinds={kinds} />
      <Posters opened={opened} onOpen={setOpened} />
      {kinds.map((kind) => {
        const Section = SECTIONS[kind]
        return (
          <section key={kind} id={kind} className={styles.section} aria-label={siteCopy.sections[kind]}>
            <Section />
          </section>
        )
      })}
      <Footer />
      <Dock opened={opened} onOpen={setOpened} />
    </main>
  )
}
