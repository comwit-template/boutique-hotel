'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { container, HouseFinder, type Search } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'
import { cn } from '@/lib/utils'
import { searchHref } from '../rooms/use-search'
import { Dining } from './dining'
import { Hero } from './hero'
import { Intro } from './intro'
import { Lane } from './lane'
import { Moments } from './moments'

export default function Home() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const router = useRouter()
  const [search, setSearch] = useState<Search>({ start: null, end: null, people: 2 })
  if (!stay.view.data) return null
  const { stay: info, rooms } = stay.view.data
  return (
    <>
      <Hero stay={info} rooms={rooms} search={search} onSearch={(change) => setSearch((now) => ({ ...now, ...change }))} onSubmit={() => router.push(searchHref(search))} />
      <Intro stay={info} />
      <section className={cn(container, 'pb-24 sm:pb-36')}>
        <HouseFinder stay={info} rooms={rooms} search={search} />
      </section>
      <Dining stay={info} />
      <Moments moments={info.moments} />
      <Lane stay={info} />
    </>
  )
}
