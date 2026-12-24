'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wordmark } from '@/lib/components/brand-mark'
import { focusRing } from '@/lib/interaction'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'

const menu = [
  { href: '/rooms', label: '객실' },
  { href: '/dining', label: '식당과 바' },
  { href: '/location', label: '오시는 길' },
]

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  return () => removeEventListener('scroll', update)
}

export function Header({ stay }: { stay: Stay }) {
  const pathname = usePathname()
  const home = pathname === '/'
  const scrolled = useSyncExternalStore(onScroll, () => scrollY > innerHeight * 0.6, () => false)
  // 홈의 첫 사진에는 이름이 이미 놓여 있어, 사진을 지난 뒤에만 가운데 이름을 보여 준다.
  const onPhoto = home && !scrolled
  const link = (href: string) => cn('flex h-11 items-center text-[0.8125rem] underline-offset-8 hover:underline', (pathname === href || pathname.startsWith(`${href}/`)) && 'underline', focusRing)
  return (
    <header className={cn('top-0 z-sticky transition-colors duration-base', home ? 'fixed inset-x-0' : 'sticky', onPhoto ? 'text-white' : 'bg-background')}>
      <div className="mx-auto grid h-14 max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:h-17 sm:px-10">
        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex gap-8">
            {menu.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={pathname === href ? 'page' : undefined} className={link(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <Link href="/" className={cn('col-start-2 flex min-h-11 items-center text-[1.25rem] leading-none transition-opacity duration-base sm:text-[1.375rem]', onPhoto && 'pointer-events-none opacity-0', focusRing)} aria-label={`${stay.name} 처음으로`} tabIndex={onPhoto ? -1 : undefined}>
          <Wordmark name={stay.name} />
        </Link>
        <div className="col-start-3 hidden items-center justify-end gap-8 md:flex">
          <Link href="/booking" className={link('/booking')}>예약 확인</Link>
          <Link href="/reserve" className={link('/reserve')}>예약하기</Link>
        </div>
      </div>
    </header>
  )
}
