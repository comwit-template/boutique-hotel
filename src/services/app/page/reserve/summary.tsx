'use client'

import { dayLabel, type Quote } from '@/lib/booking'
import { won } from '@/lib/stay'
import { Photo } from '@/services/app/_components'
import { NextButton, type BarProps } from './next-bar'

export function Summary(props: BarProps) {
  const { start, end, room, people } = props.draft
  return (
    <aside aria-label="예약 요약" className="hidden self-start bg-card lg:sticky lg:top-24 lg:block">
      {room ? <Photo image={room.photos[0]} alt="" sizes="352px" className="aspect-[3/2] w-full" /> : null}
      <div className="p-7">
        <p className="font-serif text-[1.5rem]">{room ? room.name : '숙박일'}</p>
        {start ? (
          <p className="mt-2 text-body text-soft-foreground">{dayLabel(start)}{end ? ` – ${dayLabel(end)}` : '부터'}{room && people ? <span className="block">{people}명</span> : null}</p>
        ) : (
          <p className="mt-2 text-body text-muted-foreground">입실일을 선택해 주세요.</p>
        )}
        {props.price ? <PriceLines price={props.price} /> : null}
        <div className="mt-6"><NextButton {...props} /></div>
      </div>
    </aside>
  )
}

export function PriceLines({ price }: { price: Quote }) {
  return (
    <dl className="mt-6 space-y-2 border-t border-border pt-5 text-body">
      {price.lines.map(({ label, amount }) => (
        <div key={label} className="flex justify-between"><dt className="text-soft-foreground">{label}</dt><dd className="tabular-nums">{won(amount)}</dd></div>
      ))}
      <div className="flex items-baseline justify-between pt-2"><dt className="font-semibold">총액</dt><dd className="font-serif text-[1.5rem] tabular-nums">{won(price.total)}</dd></div>
    </dl>
  )
}
