'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { won, type Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, HouseFinder, Photo, SearchBar, sectionTitle } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'
import { useSearch } from './use-search'

export default function Rooms() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [search, setSearch] = useSearch()
  const house = useRef<HTMLDivElement>(null)
  if (!stay.view.data) return null
  const { stay: info, rooms } = stay.view.data
  const show = () => house.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <>
      <div className="border-y border-border">
        <SearchBar rooms={rooms} value={search} onChange={setSearch} onSubmit={show} label="빈 방 보기" />
      </div>
      <div ref={house} className={cn(container, 'scroll-mt-16 pt-10 pb-24 sm:pt-16 sm:pb-36')}>
        <HouseFinder stay={info} rooms={rooms} search={search} heading="h1" />
      </div>
      <section className={cn(container, 'pb-24 sm:pb-36')}>
        <h2 className={sectionTitle}>방 {rooms.length}개를 한눈에</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-14 sm:mt-14 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
          {rooms.map((room, index) => <RoomItem key={room.id} room={room} low={index % 2 === 1} />)}
        </ul>
      </section>
    </>
  )
}

function RoomItem({ room, low }: { room: Room; low: boolean }) {
  return (
    <li className={cn(low && 'sm:mt-20')}>
      <Link href={`/rooms/${room.slug}`} className="group block outline-none focus-visible:ring-focus focus-visible:ring-ring">
        <Photo image={room.photos[0]} alt={`${room.name} 안`} sizes="(min-width: 640px) 46vw, 100vw" className="aspect-[4/5] w-full sm:aspect-[3/2]" />
        <span className="mt-5 flex items-baseline justify-between gap-4 font-serif">
          <span className="text-[1.5rem] leading-tight decoration-1 underline-offset-[6px] group-hover:underline">{room.name}</span>
          <span className="text-[1.0625rem] tabular-nums">{won(room.fromPrice)}부터</span>
        </span>
        <span className="mt-1.5 block text-body text-soft-foreground">{room.tagline}</span>
        <span className="mt-1 block text-[0.8125rem] text-muted-foreground">{room.floor}, {room.size}, 최대 {room.maxPeople}명</span>
      </Link>
    </li>
  )
}
