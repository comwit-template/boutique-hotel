'use client'

import { daysBetween, shortDay, type Quote } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { won } from '@/lib/stay'
import type { Draft, Step } from './use-draft'

export type BarProps = { step: Step; ready: boolean; busy: boolean; draft: Draft; price: Quote | null; onNext(): void }

const NEXT: Record<Step, string> = { date: '예약 가능 객실 보기', room: '인원과 추가 서비스', people: '예약자 정보 입력', guest: '예약 내용 확인', confirm: sampleSite ? '체험 내역 저장' : '예약 신청' }

export function NextButton({ step, ready, busy, onNext }: BarProps) {
  return (
    <Button type="button" className="h-13 w-full px-2 text-body" disabled={!ready || busy} onClick={onNext}>
      {busy ? '처리 중…' : NEXT[step]}
    </Button>
  )
}

/** 휴대폰에서 엄지가 닿는 아래에 고른 것과 다음 단추를 늘 둔다. */
export function NextBar(props: BarProps) {
  const { start, end, room, people } = props.draft
  const dates = start ? `${shortDay(start)} – ${end ? `${shortDay(end)}, ${daysBetween(start, end)}박` : ''}` : '숙박일 선택'
  return (
    <div className="fixed inset-x-0 bottom-0 z-appbar flex items-center gap-4 border-t border-border bg-background px-5 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <p className="min-w-0 flex-1 leading-snug">
        <span className="block font-serif text-[1.125rem] whitespace-nowrap tabular-nums">{props.price ? won(props.price.total) : dates}</span>
        <span className="block text-caption text-muted-foreground tabular-nums">
          {props.price && room ? <>{dates}<span className="block">{room.name} · {people}명</span></> : start && !end ? '퇴실일 선택' : start ? '객실 선택' : '입실일 선택'}
        </span>
      </p>
      <div className="w-36 shrink-0"><NextButton {...props} /></div>
    </div>
  )
}
