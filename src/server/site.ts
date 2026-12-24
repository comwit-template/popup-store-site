import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { today, type SiteContent } from '@/lib/site'
import { siteRepository, visitRepository } from '@/server/repository'

/** 다시 여는 열쇠. DB에는 되돌릴 수 없는 값만 남긴다. */
export const newVisitToken = () => randomBytes(24).toString('base64url')
export const hashVisitToken = (token: string) => createHash('sha256').update(token).digest('hex')

/** 헷갈리는 글자(0, O, 1, I)를 뺀 32자. */
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
/** 입구에서 부르는 번호. 열쇠의 해시에서 정해지므로 바꿔도 그대로고, 번호로 열쇠를 알 수는 없다. */
export const ticketCode = (tokenHash: string) =>
  Array.from({ length: 5 }, (_, index) => LETTERS[parseInt(tokenHash.slice(index * 2, index * 2 + 2), 16) % 32]).join('')

/**
 * 행사 내용을 읽으면서, 약속한 날이 지났으면 신청한 사람의 정보를 모두 지운다.
 * 사이트나 관리자를 누가 열기만 해도 지워지므로 따로 예약 작업을 두지 않는다.
 */
export async function openSite(): Promise<SiteContent | null> {
  const content = await siteRepository.find()
  if (content && today() > content.visit.deleteAfter) await visitRepository.removeAll()
  return content
}
