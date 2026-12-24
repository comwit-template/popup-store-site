'use server'

import { visitToken } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { visitRepository } from '@/server/repository'
import { hashVisitToken } from '@/server/site'

async function _cancel(token: string): Promise<void> {
  if (visitToken.safeParse(token).success)
    await visitRepository.removeByToken(hashVisitToken(token))
}

export const cancel = createAction(_cancel)
