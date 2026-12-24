import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleSiteApi } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteContentSchema } from '@/lib/site'
import { siteRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

/** 저장소에 올린 상태. 주소만 바뀐다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      return [url, { url: `https://assets.invalid${url}`, width: 4, height: 5 }]
    }),
  )

it('옮긴 뒤에도 사이트가 견본과 같고, 사진은 모두 저장소 주소를 쓴다', async () => {
  expect(await seedSite(photos())).toEqual({ siteKept: false })
  const stored = (await site.find())!
  expect(siteContentSchema.safeParse(stored).success).toBe(true)
  expect(JSON.stringify(stored)).not.toMatch(/"url":"\//)
  // 사진 크기를 뺀 글과 순서는 견본과 같다.
  const words = (value: unknown) =>
    JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''), (key, item) =>
      ['width', 'height', 'thumb'].includes(key) ? undefined : item,
    )
  expect(words(stored)).toEqual(words(await sampleSiteApi.find()))
})

it('다시 실행해도 주인이 고친 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, event: { ...content.event, intro: '고친 소개' } })
  expect(await seedSite(photos())).toEqual({ siteKept: true })
  expect((await site.find())!.event.intro).toBe('고친 소개')
})
