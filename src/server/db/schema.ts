/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { SiteContent } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 행사 내용. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  /** 첫날. */
  eventDate: text('event_date').notNull(),
  /** 날짜, 브랜드, 문구, 사진까지 화면에 나오는 모든 것. */
  content: text('content', { mode: 'json' }).$type<SiteContent>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 방문 신청. 개인정보라서 지울 때는 행을 완전히 지운다. */
export const visits = sqliteTable(
  'visits',
  {
    id: text('id').primaryKey(),
    /** 다시 여는 열쇠의 SHA-256. 열쇠 자체는 신청한 사람의 휴대폰에만 있다. */
    tokenHash: text('token_hash').notNull().unique(),
    /** YYYY-MM-DD */
    date: text('date').notNull(),
    /** HH:mm */
    time: text('time').notNull(),
    party: integer('party').notNull(),
    name: text('name').notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('visits_slot_idx').on(t.date, t.time, t.name),
    index('visits_created_idx').on(t.createdAt),
  ],
)
