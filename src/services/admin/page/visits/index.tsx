'use client'

import { DownloadIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminVisit } from '@/services/admin/state/visit'
import { DayTotals } from './day-totals'

/** 입구에서 이 화면 하나로 확인한다. 시간 순서, 같은 시간에는 이름 순서로 나온다. */
export default function Visits() {
  const visit = useAdminVisit((state) => ({
    list: state.list.load({ date: state.date, page: state.page }),
    date: state.date,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const { items, summary, page, totalPages } = visit.list.data
  if (visit.list.isLoading)
    return (
      <AdminPage>
        <Skeleton className="h-[560px] w-full rounded-card" />
      </AdminPage>
    )
  if (visit.list.isError)
    return (
      <AdminPage>
        <EmptyState title="신청을 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      </AdminPage>
    )
  return (
    <AdminPage>
      <AdminPageHeader
        title="방문 신청"
        description={`${summary.deleteAfter}이 지나면 모두 지워요.`}
        action={
          <Button
            variant="outline"
            size="lg"
            disabled={visit.isSaving || summary.visits === 0}
            onClick={() => visit.actions.download()}
          >
            <DownloadIcon />
            엑셀로 받기
          </Button>
        }
      />
      <DayTotals days={summary.days} />
      <SegmentedControl<string | null>
        aria-label="날짜 고르기"
        value={visit.date}
        onValueChange={visit.actions.filter}
        options={[
          { label: '전체', value: null, count: summary.visits },
          ...summary.days.map((day) => ({ label: day.label, value: day.date, count: day.visits })),
        ]}
      />
      {items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={visit.list.isFetching}
        >
          {items.map((item, index) => {
            const before = items[index - 1]
            // 같은 시간이 이어지면 시간을 한 번만 적는다.
            const isSame = before?.time === item.time && before.date === item.date
            return (
              <li
                key={item.id}
                className="grid grid-cols-[84px_1fr_auto_auto] items-center gap-x-4 py-2 pr-2 pl-4 text-body-sm sm:grid-cols-[92px_72px_1fr_72px_96px_auto] sm:pl-6"
              >
                <span className={cn('font-poster text-[26px] leading-none', isSame && 'sr-only')}>
                  {item.time}
                </span>
                {isSame ? <span aria-hidden="true" /> : null}
                <span className="text-muted-foreground max-sm:hidden">{item.dayLabel}</span>
                <span className="text-body font-semibold">{item.name}</span>
                <span className="text-right">{item.party}명</span>
                <span className="text-right font-mono text-label text-muted-foreground max-sm:hidden">
                  {item.code}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 text-muted-foreground"
                  aria-label={`${item.name} 신청 지우기`}
                  disabled={visit.isSaving}
                  onClick={() => visit.actions.remove(item)}
                >
                  <Trash2Icon />
                </Button>
              </li>
            )
          })}
        </ul>
      ) : (
        <EmptyState
          title={visit.date === null ? '아직 들어온 신청이 없어요' : '이날은 아직 신청이 없어요'}
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={visit.actions.setPage} />
    </AdminPage>
  )
}
