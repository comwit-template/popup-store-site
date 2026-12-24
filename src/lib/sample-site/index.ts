import { visitSchema, type VisitView } from '@/lib/site'
import type { SiteAPI } from '@/services/app/api/site'
import type { VisitAPI } from '@/services/app/api/visit'
import { content } from './content'

/** 테스트, 스토리, `pnpm seed:site` 가 함께 쓰는 견본 내용. */
export const sampleData = { content }

export const sampleSiteApi: SiteAPI = {
  find: async () => structuredClone(content),
}

/** 견본 신청은 이 브라우저에만 남기고 아무 데도 보내지 않는다. */
export const SAMPLE_VISIT_KEY = 'site:sample-visit'
const SAMPLE_TOKEN = 'sample'.padEnd(32, '-')
const SAMPLE_CODE = 'A7K2M'
/** 저장을 막은 브라우저나 미리보기 창에서도 신청하고 바꾸는 데까지 볼 수 있게 한 벌 더 들고 있는다. */
let kept: string | null = null

function read(): VisitView | null {
  try {
    kept = localStorage.getItem(SAMPLE_VISIT_KEY) ?? kept
  } catch {}
  return kept ? (JSON.parse(kept) as VisitView) : null
}

export const sampleVisit: VisitAPI = {
  /** 견본에서는 내가 잡은 자리만 줄어든다. 다른 손님은 지어내지 않는다. */
  async taken() {
    const mine = read()
    return mine ? [{ date: mine.date, time: mine.time, party: mine.party }] : []
  },
  async apply(input) {
    const { agreed: _agreed, ...rest } = visitSchema.parse(input)
    const visit = { ...rest, code: SAMPLE_CODE }
    kept = JSON.stringify(visit)
    try {
      localStorage.setItem(SAMPLE_VISIT_KEY, kept)
    } catch {}
    return { token: SAMPLE_TOKEN, visit }
  },
  async find() {
    return read()
  },
  async cancel() {
    kept = null
    try {
      localStorage.removeItem(SAMPLE_VISIT_KEY)
    } catch {}
  },
}
