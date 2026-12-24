'use client'

import type { Venue } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'

export default function Dining() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  if (!stay.view.data) return null
  const { title, venues } = stay.view.data.stay.dining
  return (
    <div className="pt-10 pb-24 sm:pt-16 sm:pb-36">
      <h1 className={cn(container, pageTitle)}>{title}</h1>
      <div className="mt-10 space-y-20 sm:mt-14 sm:space-y-32">
        {venues.map((venue, index) => <VenueRow key={venue.name} venue={venue} flipped={index % 2 === 1} />)}
      </div>
    </div>
  )
}

/** 가로 사진은 화면 끝까지, 세로 사진은 반만 쓴다. */
function VenueRow({ venue, flipped }: { venue: Venue; flipped: boolean }) {
  const tall = venue.image.height > venue.image.width
  return (
    <section className={cn('grid gap-8 lg:items-end lg:gap-20', flipped ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : 'lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]')}>
      <Photo image={venue.image} alt={venue.name} sizes={flipped ? '(min-width: 1024px) 52vw, 100vw' : '(min-width: 1024px) 65vw, 100vw'} className={cn('w-full', flipped && 'lg:order-2', tall ? 'aspect-[4/5]' : 'aspect-[3/2]')} />
      <div className={cn('px-5 sm:px-10', flipped ? 'lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]' : 'lg:pl-0')}>
        <h2 className="font-serif text-[2rem] leading-tight sm:text-[2.5rem]">{venue.name}</h2>
        <p className="mt-3 text-[0.8125rem] text-muted-foreground">{venue.floor}, {venue.hours}</p>
        <p className="mt-6 max-w-md text-body leading-[1.9] text-soft-foreground">{venue.text}</p>
        {venue.items.length ? (
          <ul className="mt-8 max-w-md divide-y divide-border border-y border-border font-serif text-[1.0625rem]">
            {venue.items.map((item) => <li key={item} className="py-3.5">{item}</li>)}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
