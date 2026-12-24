'use client'

import { Switch } from '@/lib/components/ui/switch'
import { siteCopy, type SiteContent } from '@/lib/site'
import { cn } from '@/lib/utils'
import { moved, MoveButtons } from './rows'

type Sections = SiteContent['sections']

/** 구간을 켜고 끄고 순서를 바꾼다. 포스터는 언제나 맨 앞이다. */
export function SectionOrder({
  sections,
  onChange,
}: {
  sections: Sections
  onChange(sections: Sections): void
}) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {sections.map((section, index) => {
        const name = siteCopy.sections[section.kind]
        return (
          <li key={section.kind} className="flex min-h-14 items-center gap-1">
            <Switch
              checked={section.on}
              aria-label={`${name} 보이기`}
              onCheckedChange={(on) =>
                onChange(sections.map((item, i) => (i === index ? { ...item, on } : item)))
              }
            />
            <span
              className={cn('ml-3 mr-auto text-body', !section.on && 'text-muted-foreground')}
            >
              {name}
            </span>
            <MoveButtons
              name={name}
              index={index}
              last={sections.length - 1}
              onMove={(to) => onChange(moved(sections, index, to))}
            />
          </li>
        )
      })}
    </ol>
  )
}
