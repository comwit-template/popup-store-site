'use server'

import type { SiteContent } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { openSite } from '@/server/site'

async function _find(): Promise<SiteContent | null> {
  return openSite()
}

export const find = createAction(_find)
