'use client'

import type { Room, Stay } from '@/lib/stay'
import { SearchBar, type Search } from '@/services/app/_components'

/** 맨 위층에서 내려다본 계단. 이름은 사진 속 바닥 위에, 예약 줄은 맨 아래에 둔다. */
export function Hero({ stay, rooms, search, onSearch, onSubmit }: { stay: Stay; rooms: Room[]; search: Search; onSearch(change: Partial<Search>): void; onSubmit(): void }) {
  const { image, spot, mobileImage, mobileSpot } = stay.hero
  const [, the, rest] = /^(The) (.+)$/i.exec(stay.name) ?? [null, '', stay.name]
  return (
    <section className="flex h-[calc(100svh-3.75rem-env(safe-area-inset-bottom))] min-h-[34rem] flex-col md:h-svh">
      <div className="relative flex-1 overflow-hidden bg-carpet">
       <div className="cover-box absolute inset-0">
        <div
          style={{ '--tall': mobileImage.width / mobileImage.height, '--long': image.width / image.height } as React.CSSProperties}
          className="[--ratio:var(--tall)] wide:[--ratio:var(--long)]"
        >
          <picture>
            <source media="(min-aspect-ratio: 1/1)" srcSet={image.url} width={image.width} height={image.height} />
            <img src={mobileImage.url} width={mobileImage.width} height={mobileImage.height} alt="" fetchPriority="high" className="stair-in absolute inset-0 size-full object-cover" />
          </picture>
          <h1
            style={{ '--x': `${mobileSpot.x}%`, '--y': `${mobileSpot.y}%`, '--wx': `${spot.x}%`, '--wy': `${spot.y}%` } as React.CSSProperties}
            className="name-in absolute top-(--y) left-(--x) -translate-1/2 text-center font-serif text-[5.4cqw] leading-[1.05] whitespace-nowrap text-foreground wide:top-(--wy) wide:left-(--wx) wide:text-[2.7cqw]"
          >
            {the ? <em className="block text-[.7em] wide:mr-[.24em] wide:inline">{the} </em> : null}
            {rest}
            {stay.nameKo ? <span className="mt-[.75em] block text-[max(10px,.42em)] leading-none tracking-[.06em] text-soft-foreground wide:text-[max(11px,.3em)]">{stay.nameKo}</span> : null}
          </h1>
        </div>
       </div>
        {/* 위쪽 메뉴가 밝은 벽 위에서도 읽히게 한다. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgb(38_8_14/.78),rgb(38_8_14/.45)_40%,transparent)]" />
      </div>
      <SearchBar rooms={rooms} value={search} onChange={onSearch} onSubmit={onSubmit} />
    </section>
  )
}
