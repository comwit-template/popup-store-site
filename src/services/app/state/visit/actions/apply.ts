import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import type { VisitInput } from '@/lib/site'
import { visitApi } from '../../source'
import { visit } from '../model'
import type { Pick, VisitActions } from '../types'

const TOKEN_KEY = 'site:visit-token'
/** 입장권 주소: 사이트 주소 뒤에 `#ticket=열쇠`. 샵 뒤는 서버로 가지 않는다. */
const HASH = '#ticket='

// 저장을 막은 브라우저에서도 신청하고 바꾸는 일은 되어야 한다.
function readToken(): string | null {
  if (location.hash.startsWith(HASH)) {
    const token = location.hash.slice(HASH.length)
    history.replaceState(history.state, '', location.pathname + location.search)
    keepToken(token)
    return token
  }
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}
function keepToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {}
}

export const applyActions = action<VisitActions>(({ state }) => {
  class ApplyActions {
    private model = state(visit)

    async open() {
      if (this.model.isReady) return
      const token = readToken()
      if (token) {
        try {
          this.model.ticket = await visitApi.find(token)
          if (this.model.ticket) this.model.token = token
          // 취소한 신청의 열쇠는 더 갖고 있지 않는다.
          else keepToken(null)
        } catch {
          // 잠깐 끊긴 것일 수 있으니 열쇠는 남겨 둔다. 다시 열면 찾는다.
        }
      }
      this.model.isReady = true
    }

    pick(picked: Pick | null) {
      this.model.picked = picked
      this.model.error = null
      if (picked && this.model.ticket) this.model.isEditing = true
    }

    edit(on: boolean) {
      const { ticket } = this.model
      this.model.isEditing = on
      this.model.error = null
      this.model.picked = on && ticket ? { date: ticket.date, time: ticket.time } : null
    }

    async apply(input: VisitInput) {
      if (this.model.isSending) return
      this.model.isSending = true
      this.model.error = null
      try {
        const { token, visit: ticket } = await visitApi.apply(input, this.model.token)
        keepToken(token)
        this.model.token = token
        this.model.ticket = ticket
        this.model.isFresh = true
        this.model.isEditing = false
        this.model.picked = null
      } catch (error) {
        this.model.error =
          error instanceof Error ? error.message : '신청하지 못했어요. 다시 눌러 주세요.'
      } finally {
        this.model.isSending = false
      }
      // 자리가 찼다는 답이어도 남은 자리를 새로 보여 준다.
      await this.model.taken.refetch()
    }

    async cancel() {
      const { token } = this.model
      if (!token) return
      const confirmed = await popup.confirm({
        title: '신청을 취소할까요?',
        description: '이름과 방문 시간이 모두 지워져요. 자리가 남아 있으면 다시 신청할 수 있어요.',
        confirmText: '취소하기',
        cancelText: '그대로 두기',
        destructive: true,
      })
      if (!confirmed) return
      try {
        await visitApi.cancel(token)
      } catch {
        toast.error('취소하지 못했어요. 잠시 뒤에 다시 눌러 주세요.')
        return
      }
      keepToken(null)
      this.model.token = null
      this.model.ticket = null
      this.model.isEditing = false
      this.model.isFresh = false
      this.model.picked = null
      await this.model.taken.refetch()
    }
  }
  return new ApplyActions()
})
