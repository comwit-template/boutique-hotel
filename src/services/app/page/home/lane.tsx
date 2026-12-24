'use client'

import Link from 'next/link'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle, textLink } from '@/services/app/_components'

export function Lane({ stay }: { stay: Stay }) {
  const { title, image, address } = stay.location
  return (
    <section className="grid lg:grid-cols-[58vw_minmax(0,1fr)] lg:items-end">
      <Photo image={image} alt={`${stay.name} 앞 골목`} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/5] w-full sm:aspect-[3/2]" />
      <div className={cn(container, 'py-12 sm:py-16 lg:pr-10 lg:pb-14 lg:pl-16')}>
        <h2 className={sectionTitle}>{title}</h2>
        <p className="mt-5 text-body text-soft-foreground">{address}</p>
        <p className="mt-3"><Link href="/location" className={textLink}>오시는 길</Link></p>
      </div>
    </section>
  )
}
