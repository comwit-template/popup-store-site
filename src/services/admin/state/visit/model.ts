import { keepPreviousData, model, query } from '@comwit/state'
import { visit as api, type VisitList } from '@/services/admin/api/visit'
import type { VisitArgs, VisitState } from './types'

const LIMIT = 50

export const visit = model<VisitState>({
  list: query<VisitList, VisitArgs>({
    initialData: {
      items: [],
      total: 0,
      page: 1,
      limit: LIMIT,
      totalPages: 0,
      summary: { days: [], visits: 0, party: 0, deleteAfter: '' },
    },
    queryFn: ({ date, page }) => api.findAll({ date }, { page, limit: LIMIT }),
    placeholderData: keepPreviousData,
  }),
  date: null,
  page: 1,
  isSaving: false,
})
