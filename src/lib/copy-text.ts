import { toast } from '@/lib/components/ui/toast'

/** 주소나 계좌를 복사한다. 복사를 막은 앱에서는 그 글을 보여 주어 직접 고르게 한다. */
export async function copyText(text: string, done: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(done)
  } catch {
    toast(text, { description: '복사하지 못했어요. 길게 눌러 골라 주세요.' })
  }
}
