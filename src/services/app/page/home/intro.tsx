'use client'

import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'

export function Intro({ stay }: { stay: Stay }) {
  const { title, text, image } = stay.intro
  return (
    <section className="grid items-end gap-10 pt-20 pb-24 sm:pt-32 sm:pb-36 lg:grid-cols-[minmax(0,1fr)_56vw] lg:gap-16">
      <div className={cn(container, 'max-w-none lg:pr-0 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]')}>
        <h2 className={pageTitle}>{title}</h2>
        <p className="mt-6 max-w-sm text-body leading-[1.9] text-soft-foreground sm:mt-8">{text}</p>
      </div>
      <Photo image={image} alt="1층 계단 앞" sizes="(min-width: 1024px) 56vw, 100vw" className="ml-auto aspect-[4/5] w-[calc(100%-1.25rem)] sm:aspect-[3/2] sm:w-full" />
    </section>
  )
}
