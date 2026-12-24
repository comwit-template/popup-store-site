'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { BrandList } from './brand-list'
import { DayList } from './day-list'
import { LongText, TextInput } from './fields'
import { PhotoList } from './photo-list'
import { LabeledRows } from './rows'
import { SectionOrder } from './section-order'

type Group = Exclude<keyof SiteContent, 'days' | 'brands' | 'sections'>
const { sections: names } = siteCopy

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { event, visit, guide, place, contact, share } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends Group>(key: K, change: Partial<SiteContent[K]>) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }
  const put = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) =>
    setDraft((current) => ({ ...current, [key]: value }))

  async function submit(submitted: FormEvent<HTMLFormElement>) {
    submitted.preventDefault()
    // 날을 뺀 뒤에 남은 브랜드의 차례는 저장할 때 정리한다.
    const parsed = siteContentSchema.safeParse({
      ...draft,
      brands: draft.brands.map((brand) => ({
        ...brand,
        days: brand.days.filter((index) => index < draft.days.length),
        items: brand.items.filter((item) => item.name.trim()),
      })),
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="내용 고치기" action={saveButton} />

      <AdminSection title="행사">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="이름" value={event.name} max={24} required onChange={(name) => patch('event', { name })} />
          <TextInput label="한 줄 소개" value={event.intro} max={80} required onChange={(intro) => patch('event', { intro })} />
        </div>
      </AdminSection>

      <AdminSection title="날마다 한 장씩, 포스터">
        <DayList days={draft.days} onChange={(days) => put('days', days)} />
      </AdminSection>

      <AdminSection title="구간 순서">
        <SectionOrder sections={draft.sections} onChange={(sections) => put('sections', sections)} />
      </AdminSection>

      <AdminSection title={names.brands}>
        <BrandList brands={draft.brands} days={draft.days} onChange={(brands) => put('brands', brands)} />
      </AdminSection>

      <AdminSection title={names.visit}>
        <LongText label="안내 글" value={visit.note} max={120} rows={2} onChange={(note) => patch('visit', { note })} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="한 번에 신청할 수 있는 인원"
            type="number"
            value={String(visit.maxParty)}
            required
            hint="10명까지 정할 수 있어요."
            onChange={(value) => patch('visit', { maxParty: Number(value) })}
          />
          <TextInput
            label="신청 정보를 모두 지우는 날"
            type="date"
            value={visit.deleteAfter}
            required
            hint="이날이 지나면 이름과 방문 시간이 모두 지워져요."
            onChange={(deleteAfter) => patch('visit', { deleteAfter })}
          />
        </div>
      </AdminSection>

      <AdminSection title={names.guide}>
        <LabeledRows label="안내" example="결제" rows={guide.rows} max={8} onChange={(rows) => patch('guide', { rows })} />
        <PhotoField
          label="안내 사진(가로)"
          image={guide.photo}
          className="max-w-60"
          onChange={(photo) => patch('guide', { photo })}
          onClear={() => patch('guide', { photo: null })}
        />
      </AdminSection>

      <AdminSection title={names.place}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="장소 이름" value={place.name} max={30} required onChange={(name) => patch('place', { name })} />
          <TextInput label="주소" value={place.address} max={100} required onChange={(address) => patch('place', { address })} />
        </div>
        <LabeledRows label="가는 길" example="지하철" rows={place.guides} max={6} onChange={(guides) => patch('place', { guides })} />
        <PhotoList photos={place.photos} max={6} onChange={(photos) => patch('place', { photos })} />
        <PhotoField
          label="휴대폰에서 먼저 나오는 사진(세로)"
          image={place.tall}
          shape="tall"
          className="max-w-[200px]"
          onChange={(tall) => patch('place', { tall })}
          onClear={() => patch('place', { tall: null })}
        />
      </AdminSection>

      <AdminSection title="문의할 곳">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="전화번호" type="tel" value={contact.phone} max={20} onChange={(phone) => patch('contact', { phone })} />
          <TextInput label="이메일" value={contact.email} max={80} onChange={(email) => patch('contact', { email })} />
          <TextInput label="인스타그램 아이디" value={contact.instagram} max={40} onChange={(instagram) => patch('contact', { instagram })} />
          <TextInput label="주최" value={contact.host} max={60} onChange={(host) => patch('contact', { host })} />
        </div>
      </AdminSection>

      <AdminSection title="메신저에 보낼 때">
        <TextInput label="제목" value={share.title} max={40} required onChange={(title) => patch('share', { title })} />
        <TextInput label="설명" value={share.description} max={80} required onChange={(description) => patch('share', { description })} />
        <PhotoField
          label="공유 사진(가로 1200×630)"
          image={share.image}
          shape="share"
          className="max-w-80"
          onChange={(image) => patch('share', { image })}
        />
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
