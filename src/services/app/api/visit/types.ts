import type { Taken, VisitInput, VisitView } from '@/lib/site'

export interface VisitAPI {
  /** 칸마다 이미 찬 인원. */
  taken: () => Promise<Taken[]>
  /** 자리를 잡는다. 열쇠가 있으면 그 신청을 바꾼다. 돌려받은 열쇠로 다시 열고 바꾼다. */
  apply: (input: VisitInput, token: string | null) => Promise<{ token: string; visit: VisitView }>
  /** 열쇠에 맞는 신청. 취소했거나 없으면 null. */
  find: (token: string) => Promise<VisitView | null>
  /** 신청과 이름을 완전히 지운다. */
  cancel: (token: string) => Promise<void>
}
