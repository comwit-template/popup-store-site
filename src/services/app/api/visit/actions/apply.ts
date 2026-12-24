'use server'

import { isOn, isOpenSlot, visitSchema, visitToken, type VisitInput, type VisitView } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { visitRepository } from '@/server/repository'
import { hashVisitToken, newVisitToken, openSite, ticketCode } from '@/server/site'

const HOUR = 60 * 60 * 1000
/** 소식을 올린 직후에도 넉넉하고, 장난으로 채우기에는 모자란 수. */
const NEW_PER_HOUR = 600

async function _apply(
  input: VisitInput,
  token: string | null,
): Promise<{ token: string; visit: VisitView }> {
  const parsed = visitSchema.safeParse(input)
  if (!parsed.success) throw new ActionError('적은 내용을 다시 확인해 주세요.')
  const visit = parsed.data
  const content = await openSite()
  if (!content || !isOn(content, 'visit')) throw new ActionError('지금은 신청을 받지 않아요.')
  const day = content.days.find((item) => item.date === visit.date)
  if (!day || !isOpenSlot(day, visit.time))
    throw new ActionError('이 시간은 신청할 수 없어요. 다른 시간을 골라 주세요.')
  if (visit.party > content.visit.maxParty)
    throw new ActionError(`한 번에 ${content.visit.maxParty}명까지 신청할 수 있어요.`)

  const done = (key: string) => {
    const { agreed: _agreed, ...view } = visit
    return { token: key, visit: { ...view, code: ticketCode(hashVisitToken(key)) } }
  }
  const full = () => new ActionError('방금 자리가 찼어요. 다른 시간을 골라 주세요.')

  // 가진 열쇠가 실제 신청과 맞을 때만 바꾼다. 취소한 신청이면 새 열쇠를 준다.
  if (token && visitToken.safeParse(token).success) {
    const hash = hashVisitToken(token)
    if (await visitRepository.findByToken(hash)) {
      if (!(await visitRepository.change(hash, visit, day.capacity))) throw full()
      return done(token)
    }
  }
  if ((await visitRepository.countSince(new Date(Date.now() - HOUR))) >= NEW_PER_HOUR)
    throw new ActionError('신청이 한꺼번에 몰렸어요. 조금 뒤에 다시 눌러 주세요.')
  const created = newVisitToken()
  if (!(await visitRepository.create(hashVisitToken(created), visit, day.capacity))) throw full()
  return done(created)
}

export const apply = createAction(_apply)
