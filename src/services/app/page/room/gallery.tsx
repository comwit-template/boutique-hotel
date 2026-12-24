'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import type { Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { Lightbox, Photo } from '@/services/app/_components'

/** 휴대폰은 옆으로 넘기고, 넓은 화면은 한 장을 크게 두고 나머지를 오른쪽 아래로 이어 붙인다. */
export function Gallery({ room }: { room: Room }) {
  const [viewing, setViewing] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const { photos, name } = room
  return (
    <div className="relative">
      <ul
        onScroll={(event) => setShown(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:h-[min(46rem,78svh)] lg:grid-cols-[2.3fr_1fr] lg:grid-rows-2 lg:gap-2 lg:overflow-visible"
      >
        {photos.map((photo, index) => (
          <li key={photo.url} className={cn('w-full shrink-0 snap-start lg:min-h-0', index === 0 && 'lg:row-span-2', index > 2 && 'lg:hidden', photos.length === 1 && 'lg:col-span-2')}>
            <Button type="button" variant="plain" size="none" className="block size-full active:scale-100" onClick={() => setViewing(index)} aria-label={`${name} 사진 ${index + 1} 크게 보기`}>
              <Photo image={photo} alt={`${name} 사진 ${index + 1}`} eager={index === 0} sizes={index === 0 ? '(min-width: 1024px) 70vw, 100vw' : '(min-width: 1024px) 30vw, 100vw'} className="aspect-[4/5] size-full sm:aspect-[3/2] lg:aspect-auto" />
            </Button>
          </li>
        ))}
      </ul>
      <span className="pointer-events-none absolute right-5 bottom-4 text-[0.8125rem] text-white tabular-nums [text-shadow:0_0_10px_rgb(0_0_0/.7)] lg:hidden">{shown + 1} / {photos.length}</span>
      <Lightbox title={name} photos={photos} index={viewing} onChange={setViewing} />
    </div>
  )
}
