'use server'

import { visitToken, type VisitView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { visitRepository } from '@/server/repository'
import { hashVisitToken, ticketCode } from '@/server/site'

async function _find(token: string): Promise<VisitView | null> {
  if (!visitToken.safeParse(token).success) return null
  const hash = hashVisitToken(token)
  const found = await visitRepository.findByToken(hash)
  if (!found) return null
  const { date, time, party, name } = found
  return { date, time, party, name, code: ticketCode(hash) }
}

export const find = createAction(_find)
