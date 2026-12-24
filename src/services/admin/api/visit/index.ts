import { resolveActions } from '@/lib/utils'

export * from './types'

import { exportCsv } from './actions/export-csv'
import { findAll } from './actions/find-all'
import { remove } from './actions/remove'

export const visit = resolveActions({ exportCsv, findAll, remove })
