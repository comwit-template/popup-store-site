import 'server-only'
import { and, asc, count, eq, gte, sql } from 'drizzle-orm'
import type { Taken, VisitInput } from '@/lib/site'
import { getDb } from '@/server/db'
import { visits } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Visit = typeof visits.$inferSelect
export type DayTotal = { date: string; visits: number; party: number }

/** 시간이 빠른 순서. 같은 시간에는 이름 순서라 입구에서 바로 찾는다. */
async function findAll(
  filter: { date: string | null },
  { page, limit }: PageRequest,
): Promise<Pageable<Visit>> {
  const db = await getDb()
  const where = filter.date === null ? undefined : eq(visits.date, filter.date)
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(visits)
      .where(where)
      .orderBy(asc(visits.date), asc(visits.time), asc(visits.name), asc(visits.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(visits).where(where),
  ])
  return toPage(items, total, { page, limit })
}

const people = sql<number>`sum(${visits.party})`.mapWith(Number)

/** 날마다 신청 수와 인원. */
async function totals(): Promise<DayTotal[]> {
  const db = await getDb()
  return db
    .select({ date: visits.date, visits: count(), party: people })
    .from(visits)
    .groupBy(visits.date)
}

/** 칸마다 이미 찬 인원. 이름은 나가지 않는다. */
async function taken(): Promise<Taken[]> {
  const db = await getDb()
  return db
    .select({ date: visits.date, time: visits.time, party: people })
    .from(visits)
    .groupBy(visits.date, visits.time)
}

async function findByToken(tokenHash: string): Promise<Visit | null> {
  const db = await getDb()
  const [visit] = await db.select().from(visits).where(eq(visits.tokenHash, tokenHash))
  return visit ?? null
}

/** 장난 신청을 막을 때 센다. */
async function countSince(since: Date): Promise<number> {
  const db = await getDb()
  const [{ total }] = await db
    .select({ total: count() })
    .from(visits)
    .where(gte(visits.createdAt, since))
  return total
}

/** 같은 칸의 다른 사람 인원에 나를 더해도 자리를 넘지 않는지. 저장과 한 문장이라 동시에 눌러도 넘치지 않는다. */
const fits = (tokenHash: string, { date, time, party }: VisitInput, capacity: number) =>
  sql`(select coalesce(sum(seat.party), 0) from ${visits} as seat
    where seat.date = ${date} and seat.time = ${time} and seat.token_hash <> ${tokenHash}) + ${party} <= ${capacity}`

/** 자리가 남아 있을 때만 넣는다. 넣지 못했으면 false. */
async function create(tokenHash: string, input: VisitInput, capacity: number): Promise<boolean> {
  const db = await getDb()
  const now = Date.now()
  const rows = await db.all<{ id: string }>(sql`
    insert into ${visits} (id, token_hash, date, time, party, name, consented_at, created_at, updated_at)
    select ${uuid()}, ${tokenHash}, ${input.date}, ${input.time}, ${input.party}, ${input.name}, ${now}, ${now}, ${now}
    where ${fits(tokenHash, input, capacity)}
    returning id`)
  return rows.length > 0
}

/** 옮길 칸에 자리가 남아 있을 때만 바꾼다. 못 바꾸면 전에 잡은 자리는 그대로다. */
async function change(tokenHash: string, input: VisitInput, capacity: number): Promise<boolean> {
  const db = await getDb()
  const now = new Date()
  const { date, time, party, name } = input
  const rows = await db
    .update(visits)
    .set({ date, time, party, name, consentedAt: now, updatedAt: now })
    .where(and(eq(visits.tokenHash, tokenHash), fits(tokenHash, input, capacity)))
    .returning({ id: visits.id })
  return rows.length > 0
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(visits).where(eq(visits.id, id))
}

async function removeByToken(tokenHash: string): Promise<void> {
  const db = await getDb()
  await db.delete(visits).where(eq(visits.tokenHash, tokenHash))
}

async function removeAll(): Promise<void> {
  const db = await getDb()
  await db.delete(visits)
}

export const visitRepository = {
  findAll,
  totals,
  taken,
  findByToken,
  countSince,
  create,
  change,
  remove,
  removeByToken,
  removeAll,
}
