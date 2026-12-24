'use client'

import { useSearchParams } from 'next/navigation'
import { isDay } from '@/lib/booking'
import type { Search } from '@/services/app/_components'

function query({ start, end, people }: Search): string {
  const params = new URLSearchParams()
  if (start) params.set('in', start)
  if (start && end) params.set('out', end)
  params.set('people', String(people))
  return params.toString()
}
export const searchHref = (search: Search) => `/rooms?${query(search)}`

/** 고른 날짜와 인원을 주소에 둔다. 뒤로 가도, 새로 고쳐도 남는다. */
export function useSearch(): [Search, (change: Partial<Search>) => void] {
  const params = useSearchParams()
  const [from, to] = [params.get('in'), params.get('out')]
  const start = from && isDay(from) ? from : null
  const end = start && to && isDay(to) && to > start ? to : null
  const asked = Number(params.get('people'))
  const search: Search = { start, end, people: Number.isInteger(asked) && asked > 0 && asked < 31 ? asked : 2 }
  return [search, (change) => window.history.replaceState(null, '', `?${query({ ...search, ...change })}`)]
}
