import type { Query } from '@comwit/state'
import type { Taken, VisitInput, VisitView } from '@/lib/site'

export type Pick = { date: string; time: string }
export type VisitState = {
  /** 칸마다 이미 찬 인원. */
  taken: Query<Taken[]>
  /** 고른 시간. 포스터와 시간표, 신청서가 함께 쓴다. */
  picked: Pick | null
  shownDate: string | null
  /** 이미 받은 입장권. 다시 열면 여기부터 보인다. */
  ticket: VisitView | null
  /** 이 휴대폰에 남은 입장권을 찾아봤는지. */
  isReady: boolean
  isEditing: boolean
  /** 방금 받았는지. 입장권을 화면 가운데로 데려온다. */
  isFresh: boolean
  isSending: boolean
  error: string | null
  /** 다른 기기에서도 여는 주소의 열쇠. */
  token: string | null
}
export type VisitActions = {
  /** 이 휴대폰이나 주소에 남은 열쇠로 입장권을 찾는다. */
  open(): Promise<void>
  /** 칸을 고른다. 입장권이 있으면 바꾸기로 이어진다. */
  pick(picked: Pick | null): void
  showDate(date: string): void
  edit(on: boolean): void
  apply(input: VisitInput): Promise<void>
  cancel(): Promise<void>
}
