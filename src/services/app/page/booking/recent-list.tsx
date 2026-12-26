'use client'

import { ChevronRightIcon } from '@comwit/ui/icons'
import { dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { sectionTitle } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

/** 견본에서만 보인다. 실제 사이트에서는 예약번호로만 찾는다. */
export function RecentList() {
  const booking = useBooking((state) => ({ recent: state.recent.load(), actions: state.actions }))
  if (!booking.recent.data.length) return null
  return (
    <section>
      <h2 className={sectionTitle}>최근 체험 내역</h2>
      <p className="mt-2 text-label text-muted-foreground">호텔에는 전송하지 않습니다.</p>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {booking.recent.data.map((item) => (
          <li key={item.id}>
            <Button type="button" variant="plain" size="none" onClick={() => booking.actions.show(item)} className="flex w-full items-center gap-5 py-4 text-left">
              <span className="font-serif text-title-lg font-normal">{item.roomName}</span>
              <span className="min-w-0 flex-1 text-label text-soft-foreground">{dayLabel(item.start)}, {item.nights}박</span>
              <span className="text-label">{item.status === 'cancelled' ? '취소' : '저장'}</span>
              <ChevronRightIcon className="size-5 text-muted-foreground" />
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
