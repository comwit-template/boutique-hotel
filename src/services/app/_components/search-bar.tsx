'use client'

import { useState } from 'react'
import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { dayLabel, daysBetween, shortDay } from '@/lib/booking'
import { BottomSheet, BottomSheetContent, BottomSheetDescription, BottomSheetFooter, BottomSheetHeader, BottomSheetTitle, BottomSheetTrigger } from '@/lib/components/ui/bottom-sheet'
import { Button } from '@/lib/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/lib/components/ui/popover'
import type { Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { CalendarBones, StayCalendar, type StayPick } from './stay-calendar'
import { useNights } from './use-nights'

export type Search = StayPick & { people: number }

type Props = { rooms: Room[]; value: Search; onChange(change: Partial<Search>): void; onSubmit(): void; label?: string }

/** 날짜와 인원, 객실 찾기 한 줄. 넓은 화면은 달력을 위로 펴고, 휴대폰은 아래에서 올라온다. */
export function SearchBar(props: Props) {
  return (
    <>
      <WideBar {...props} />
      <PhoneBar {...props} />
    </>
  )
}

function WideBar({ rooms, value, onChange, onSubmit, label = '예약 가능 객실 보기' }: Props) {
  const [open, setOpen] = useState(false)
  const { start, end, people } = value
  return (
    <div className="hidden h-[5.5rem] items-stretch divide-x divide-border md:flex">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button type="button" variant="plain" size="none" className="grid flex-[2] grid-cols-2 divide-x divide-border text-left active:scale-100">
            <Field name="입실" value={start ? dayLabel(start) : '날짜 선택'} empty={!start} />
            <Field name="퇴실" value={end ? dayLabel(end) : start ? '퇴실일 선택' : '날짜 선택'} empty={!end} />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={16} glassVariant="frosted" className="max-h-[calc(100dvh-9rem)] w-[min(94vw,50rem)] overflow-y-auto bg-popover p-7">
          <Calendar
            rooms={rooms}
            value={value}
            onChange={(pick) => {
              onChange(pick)
              if (pick.end) setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
      <div className="flex flex-1 items-center justify-between gap-2 px-3 lg:px-8">
        <span>
          <span className="block text-[0.75rem] text-muted-foreground">인원</span>
          <span className="mt-1 block font-serif text-[1.125rem] leading-none">{people}명</span>
        </span>
        <People rooms={rooms} people={people} onChange={(count) => onChange({ people: count })} />
      </div>
      <Button type="button" className="h-full w-[clamp(9rem,17vw,16rem)] text-[0.9375rem]" onClick={() => (end ? onSubmit() : setOpen(true))}>{label}</Button>
    </div>
  )
}

function PhoneBar({ rooms, value, onChange, onSubmit, label = '예약 가능 객실 보기' }: Props) {
  const [open, setOpen] = useState(false)
  const { start, end, people } = value
  const done = () => {
    setOpen(false)
    onSubmit()
  }
  return (
    <div className="flex h-[4.5rem] items-stretch md:hidden">
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetTrigger asChild>
          <Button type="button" variant="plain" size="none" className="flex min-w-0 flex-1 flex-col items-start justify-center gap-1.5 px-5 text-left active:scale-100">
            <span className="text-[0.75rem] leading-none text-muted-foreground">날짜와 인원</span>
            <span className="font-serif text-[1.0625rem] leading-none whitespace-nowrap">
              {start && end ? `${shortDay(start)} – ${shortDay(end)}` : '숙박일 선택'}<span className="text-muted-foreground">, {people}명</span>
            </span>
          </Button>
        </BottomSheetTrigger>
        <BottomSheetContent glassVariant="frosted" className="bg-popover">
          <BottomSheetHeader className="flex-row items-center justify-between">
            <BottomSheetTitle className="font-serif text-[1.25rem] font-normal">{start && !end ? '퇴실일 선택' : end ? '숙박일과 인원' : '입실일 선택'}</BottomSheetTitle>
            <BottomSheetDescription className="sr-only">입실일과 퇴실일을 선택해 주세요.</BottomSheetDescription>
            <span className="flex items-center gap-2 text-label">
              <People rooms={rooms} people={people} onChange={(count) => onChange({ people: count })} shown />
            </span>
          </BottomSheetHeader>
          <div className="min-h-0 flex-1 overflow-y-auto px-5"><Calendar rooms={rooms} value={value} onChange={onChange} /></div>
          <BottomSheetFooter>
            <Button type="button" className="h-13 w-full" disabled={!end} onClick={done}>{start && end ? `${daysBetween(start, end)}박 · 예약 가능 객실 보기` : '숙박일 선택'}</Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
      <Button type="button" className="h-full w-36 px-2 text-[0.875rem]" onClick={() => (end ? onSubmit() : setOpen(true))}>{label}</Button>
    </div>
  )
}

function Field({ name, value, empty }: { name: string; value: string; empty: boolean }) {
  return (
    <span className="flex flex-col justify-center px-6 lg:px-10">
      <span className="text-[0.75rem] text-muted-foreground">{name}</span>
      <span className={cn('mt-1 font-serif text-[1.125rem] leading-none whitespace-nowrap', empty && 'text-muted-foreground')}>{value}</span>
    </span>
  )
}

function People({ rooms, people, onChange, shown }: { rooms: Room[]; people: number; onChange(people: number): void; shown?: boolean }) {
  const most = Math.max(1, ...rooms.map((room) => room.maxPeople))
  return (
    <span className="flex items-center">
      <Button type="button" variant="ghost" className="size-11 p-0" disabled={people <= 1} onClick={() => onChange(people - 1)} aria-label="한 명 줄이기"><MinusIcon className="size-4" /></Button>
      {shown ? <output className="min-w-9 text-center tabular-nums">{people}명</output> : null}
      <Button type="button" variant="ghost" className="size-11 p-0" disabled={people >= most} onClick={() => onChange(people + 1)} aria-label="한 명 늘리기"><PlusIcon className="size-4" /></Button>
    </span>
  )
}

function Calendar({ rooms, value, onChange }: { rooms: Room[]; value: StayPick; onChange(pick: StayPick): void }) {
  const { today, nights, failed } = useNights(rooms)
  if (failed) return <p role="alert" className="text-body text-destructive">{failed}</p>
  return today && nights ? (
    <>
      <p className="mb-3 text-label text-soft-foreground">날짜별 1박 최저 요금 · 추가 인원 요금 별도</p>
      <StayCalendar rooms={nights} today={today} value={value} onChange={onChange} />
    </>
  ) : <CalendarBones />
}
