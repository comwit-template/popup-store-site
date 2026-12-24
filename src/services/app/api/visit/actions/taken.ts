'use server'

import type { Taken } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { visitRepository } from '@/server/repository'

async function _taken(): Promise<Taken[]> {
  return visitRepository.taken()
}

export const taken = createAction(_taken)
