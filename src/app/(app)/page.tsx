import type { Metadata } from 'next'
import { connection } from 'next/server'
import { buildMetadata, eventJsonLd, JsonLd } from '@/lib/seo'
import { sampleSite } from '@/lib/site-mode'
import HomePage from '@/services/app/page/home'
import { siteApi } from '@/services/app/state/source'

/** 메신저에 보낼 때 나오는 제목과 사진도 관리자에서 고친 것을 따른다. */
export async function generateMetadata(): Promise<Metadata> {
  await connection()
  const content = await siteApi.find()
  if (!content) return buildMetadata({ path: '/' })
  const { title, description, image } = content.share
  return {
    ...buildMetadata({ title, description, path: '/', ogImage: image }),
    title: { absolute: title },
  }
}

export default async function Page() {
  await connection()
  // 지어낸 견본 행사는 검색에 행사로 올리지 않는다.
  const content = sampleSite ? null : await siteApi.find()
  return (
    <>
      {content ? <JsonLd data={eventJsonLd(content)} /> : null}
      <HomePage />
    </>
  )
}
