'use client'

export * from './types'

import { create } from '@comwit/state'
import { applyActions } from './actions/apply'
import { visit } from './model'
import type { VisitActions, VisitState } from './types'

export const useVisit = create<VisitState, VisitActions>(visit, { actions: [applyActions] })
