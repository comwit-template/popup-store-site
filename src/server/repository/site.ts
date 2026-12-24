import 'server-only'
import { eq } from 'drizzle-orm'
import type { SiteContent } from '@/lib/site'
import { getDb } from '@/server/db'
import { siteProfile } from '@/server/db/schema'

const MAIN = 'main'

/** 행사 내용. 아직 옮기지 않았으면 null. */
async function find(): Promise<SiteContent | null> {
  const db = await getDb()
  const [row] = await db.select().from(siteProfile).where(eq(siteProfile.id, MAIN))
  return row?.content ?? null
}

async function save(content: SiteContent): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const values = { eventDate: content.days[0].date, content, updatedAt: now }
  await db
    .insert(siteProfile)
    .values({ id: MAIN, createdAt: now, ...values })
    .onConflictDoUpdate({ target: siteProfile.id, set: values })
}

export const siteRepository = { find, save }
