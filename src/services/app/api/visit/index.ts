import { resolveActions } from '@/lib/utils'

export * from './types'

import { apply } from './actions/apply'
import { cancel } from './actions/cancel'
import { find } from './actions/find'
import { taken } from './actions/taken'

export const visit = resolveActions({ apply, cancel, find, taken })
