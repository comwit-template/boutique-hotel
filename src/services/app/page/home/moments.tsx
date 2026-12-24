'use client'

import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo } from '@/services/app/_components'

/** 머무는 동안 손에 닿는 것들. 휴대폰에서는 옆으로 넘긴다. */
export function Moments({ moments }: { moments: Stay['moments'] }) {
  if (!moments.length) return null
  return (
    <section aria-label="호텔에서 만나는 것" className="py-20 sm:py-36">
      <ul className={cn(container, 'no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto md:grid md:grid-cols-3 md:gap-10 lg:gap-16')}>
        {moments.map(({ text, image }, index) => (
          <li key={text} className={cn('w-[74vw] shrink-0 snap-start md:w-auto', index % 3 === 1 && 'md:mt-24', index % 3 === 2 && 'md:mt-10')}>
            <Photo image={image} alt="" sizes="(min-width: 768px) 30vw, 74vw" className="aspect-[4/5] w-full" />
            <p className="mt-4 font-serif text-[1.0625rem] leading-snug">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
