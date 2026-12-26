'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { addDays, dayLabel, daysBetween, peopleProblem, quote, rangeProblem } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { won, type Room, type Stay, type Venue } from '@/lib/stay'
import { Photo } from './photo'
import type { Search } from './search-bar'
import { SectionView } from './section-view'
import { sectionTitle, textLink } from './styles'
import { useNights } from './use-nights'

/** 건물 단면에서 방을 고른다. 날짜를 고르지 않았으면 오늘 밤을 보여 준다. */
export function HouseFinder({ stay, rooms, search, heading: Heading = 'h2' }: { stay: Stay; rooms: Room[]; search: Search; heading?: 'h1' | 'h2' }) {
  const [chosen, setChosen] = useState<string | null>(null)
  const card = useRef<HTMLDivElement>(null)
  const { today, nights, failed } = useNights(rooms)
  const picked = search.start !== null && search.end !== null
  const range = picked ? { start: search.start!, end: search.end! } : today ? { start: today, end: addDays(today, 1) } : null

  const of = (room: Room) => nights?.find(({ id }) => id === room.id)?.nights
  /** 그날 묵을 수 없는 까닭. 달력을 읽기 전에는 모두 켜 둔다. */
  const problemOf = (room: Room) => {
    const list = of(room)
    if (!list || !range || !today) return null
    return peopleProblem(room, search.people) ?? rangeProblem(room, list, range, today)
  }
  const free = rooms.filter((room) => !problemOf(room))
  const venue = stay.dining.venues.find(({ name }) => name === chosen)
  const room = venue ? undefined : (rooms.find(({ id }) => id === chosen) ?? free[0] ?? rooms[0])
  const when = picked ? `${dayLabel(range!.start)}부터 ${daysBetween(range!.start, range!.end)}박` : '오늘 밤'

  /** 휴대폰에서는 누른 방의 이름과 사진이 단면 아래로 올라오게 한다. */
  function pick(id: string) {
    setChosen(id)
    const over = (card.current?.getBoundingClientRect().top ?? 0) - window.innerHeight * 0.5
    if (window.innerWidth < 1024 && over > 0) window.scrollBy({ top: over, behavior: 'smooth' })
  }

  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-x-24">
      <div className="lg:col-start-2 lg:row-start-1">
        <Heading className={sectionTitle}>{stay.section.title}</Heading>
        <p aria-live="polite" className="mt-4 min-h-6 text-body text-soft-foreground">
          {failed ?? (nights ? (free.length ? `${when} · ${search.people}명 기준, 불이 켜진 객실 ${free.length}개를 예약할 수 있습니다.` : `${when} · ${search.people}명 기준, 예약 가능한 객실이 없습니다. 날짜나 인원을 변경해 주세요.`) : '')}
        </p>
      </div>
      <SectionView
        stay={stay}
        rooms={rooms}
        lit={(item) => !problemOf(item)}
        picked={venue?.name ?? room?.id ?? null}
        onPick={pick}
        sizes="(min-width: 1024px) 48vw, 100vw"
        className="-mx-5 sm:mx-0 lg:col-start-1 lg:row-span-2 lg:row-start-1"
      />
      <div ref={card} className="lg:col-start-2 lg:row-start-2">
        {venue ? <VenueCard venue={venue} /> : null}
        {room ? <RoomCard key={room.id} room={room} problem={problemOf(room)} range={range} people={search.people} price={of(room) && range ? quote(room, of(room)!, range, search.people).total : null} picked={picked} /> : null}
      </div>
    </div>
  )
}

function RoomCard({ room, problem, range, people, price, picked }: { room: Room; problem: string | null; range: { start: string; end: string } | null; people: number; price: number | null; picked: boolean }) {
  const dates = range ? `in=${range.start}&out=${range.end}&people=${people}` : ''
  const facts = [['층', room.floor], ['창', room.view], ['크기', room.size], ['인원', `최대 ${room.maxPeople}명`]]
  return (
    <article>
      <Link href={`/rooms/${room.slug}`} aria-label={`${room.name} 보기`} tabIndex={-1}>
        <Photo image={room.photos[0]} alt={`${room.name} 안`} sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[3/2] w-full" />
      </Link>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-[1.75rem] leading-tight">{room.name}</h3>
        <p className="text-right font-serif text-[1.25rem] tabular-nums">
          <span className="block text-label text-muted-foreground">{problem || price === null || !range ? '1박 요금' : `${people}명 · ${daysBetween(range.start, range.end)}박 총액`}</span>
          {problem || price === null ? `${won(room.fromPrice)}부터` : won(price)}
        </p>
      </div>
      <p className="mt-1.5 text-body text-soft-foreground">{room.tagline}</p>
      <dl className="mt-5 grid grid-cols-[2.75rem_1fr] gap-y-1.5 text-[0.8125rem] sm:grid-cols-[2.75rem_1fr_2.75rem_1fr]">
        {facts.map(([name, value]) => (
          <div key={name} className="contents">
            <dt className="text-muted-foreground">{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex items-center gap-6">
        <Button asChild className="h-13 flex-1 sm:max-w-56">
          <Link href={problem || !range ? `/rooms/${room.slug}#dates` : `/reserve?${dates}&room=${room.slug}&step=people`}>{problem ? '다른 날짜 보기' : picked ? '이 객실 예약' : '오늘 밤 예약'}</Link>
        </Button>
        <Link href={`/rooms/${room.slug}`} className={textLink}>객실 상세</Link>
      </div>
      {problem ? <p className="mt-3 text-[0.8125rem] text-primary">{problem}</p> : null}
    </article>
  )
}

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article>
      <Photo image={venue.image} alt={venue.name} sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[3/2] w-full object-[50%_60%]" />
      <h3 className="mt-5 font-serif text-[1.75rem] leading-tight">{venue.name}</h3>
      <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">{venue.floor}, {venue.hours}</p>
      <p className="mt-3 text-body text-soft-foreground">{venue.text}</p>
      <p className="mt-4"><Link href="/dining" className={textLink}>식당과 바 보기</Link></p>
    </article>
  )
}
