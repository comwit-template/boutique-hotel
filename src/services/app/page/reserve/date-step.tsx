'use client'

import type { RoomNights } from '@/lib/booking'
import { CalendarBones, pageTitle, StayCalendar } from '@/services/app/_components'
import type { Draft } from './use-draft'

export function DateStep({ draft, nights, today }: { draft: Draft; nights: RoomNights[] | null; today: string | null }) {
  const { start, end, go } = draft
  return (
    <>
      <h1 className={pageTitle}>{start && !end ? '퇴실일 선택' : '숙박일 선택'}</h1>
      <p className="mt-2 mb-6 text-body text-soft-foreground lg:mb-8">달력에는 날짜별 1박 최저 요금이 표시됩니다. 추가 인원 요금은 별도입니다.</p>
      {nights && today ? (
        <StayCalendar stacked rooms={nights} today={today} value={{ start, end }} onChange={(pick) => go({ in: pick.start, out: pick.end })} />
      ) : (
        <CalendarBones />
      )}
    </>
  )
}
