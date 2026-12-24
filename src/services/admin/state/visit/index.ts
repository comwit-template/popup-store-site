'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { visit } from './model'
import type { VisitActions, VisitState } from './types'

export const useAdminVisit = create<VisitState, VisitActions>(visit, { actions: [manageActions] })
