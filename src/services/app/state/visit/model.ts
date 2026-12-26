import { model, query } from '@comwit/state'
import type { Taken } from '@/lib/site'
import { visitApi } from '../source'
import type { VisitState } from './types'

export const visit = model<VisitState>({
  taken: query<Taken[]>({ initialData: [], queryFn: () => visitApi.taken() }),
  picked: null,
  shownDate: null,
  ticket: null,
  isReady: false,
  isEditing: false,
  isFresh: false,
  isSending: false,
  error: null,
  token: null,
})
