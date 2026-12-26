'use client'

import Link from 'next/link'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle, textLink } from '@/services/app/_components'

/** 버건디 바탕 위의 식당과 바. 첫 곳은 가로로, 둘째 곳은 세로로 크게 놓는다. */
export function Dining({ stay }: { stay: Stay }) {
  const { title, venues } = stay.dining
  if (!venues.length) return null
  return (
    <section className="bg-carpet py-20 text-carpet-ink sm:py-32">
      <div className={container}>
        <div className="flex items-end justify-between gap-6">
          <h2 className={sectionTitle}>{title}</h2>
          <Link href="/dining" className={cn(textLink, 'decoration-carpet-muted')}>메뉴와 운영 시간</Link>
        </div>
        <ul className="mt-10 grid gap-14 sm:mt-14 lg:grid-cols-[1.9fr_1fr] lg:gap-10">
          {venues.map((venue, index) => (
            <li key={venue.name} className={cn(index > 1 && 'lg:col-span-1')}>
              <Photo image={venue.image} alt={venue.name} sizes={index % 2 ? '(min-width: 1024px) 32vw, 100vw' : '(min-width: 1024px) 62vw, 100vw'} className={cn('w-full bg-carpet lg:aspect-auto lg:h-[36rem]', index % 2 ? 'aspect-[4/5]' : 'aspect-[3/2]')} />
              <h3 className="mt-5 font-serif text-[1.5rem] leading-tight">{venue.name}</h3>
              <p className="mt-2 text-[0.8125rem] text-carpet-muted">{venue.floor}, {venue.hours}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
