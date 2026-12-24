'use client'

import { Button } from '@/lib/components/ui/button'
import type { Box, Room, Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'

const at = ({ x, y, w, h }: Box) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` })
const only = ({ x, y, w, h }: Box) => `inset(${y}% ${100 - x - w}% ${100 - y - h}% ${x}%)`

/** 객실 이름에서 번호만 쓴다. 번호가 없으면 이름을 그대로 쓴다. */
export const roomNumber = (name: string) => /\d+/.exec(name)?.[0] ?? name

/**
 * 건물 단면. 불이 꺼진 방은 같은 그림을 그 방만큼만 어둡게 겹친다.
 * 방의 자리(box)는 관리자에서 그림 위에 네모를 그려 정한다.
 */
export function SectionView({ stay, rooms, lit, picked, onPick, sizes, className }: {
  stay: Stay
  rooms: Room[]
  lit(room: Room): boolean
  /** 객실 id 또는 식당 이름 */
  picked: string | null
  /** 없으면 누를 수 없는 그림이다. */
  onPick?(id: string): void
  sizes: string
  className?: string
}) {
  const { image } = stay.section
  const small = image.thumb ? `${image.thumb} ${Math.round((640 * image.width) / Math.max(image.width, image.height))}w, ${image.url} ${image.width}w` : undefined
  const picture = { src: image.url, srcSet: small, sizes, width: image.width, height: image.height }
  const spots = [
    ...rooms.map((room) => ({ id: room.id, box: room.box, label: roomNumber(room.name), on: lit(room), note: `${room.name}, ${room.floor}, ${lit(room) ? '비어 있어요' : '묵을 수 없어요'}` })),
    ...(onPick ? stay.dining.venues.map((venue) => ({ id: venue.name, box: venue.box, label: '', on: true, note: `${venue.name}, ${venue.floor}` })) : []),
  ]
  return (
    <div className={cn('relative', className)}>
      <img {...picture} alt={`${stay.name} 건물을 세로로 자른 그림`} className="block h-auto w-full" />
      {rooms.map((room) => (
        <img
          key={room.id}
          {...picture}
          alt=""
          style={{ clipPath: only(room.box) }}
          className={cn('pointer-events-none absolute inset-0 size-full brightness-[.24] saturate-[.7] transition-opacity duration-700 motion-reduce:transition-none', lit(room) ? 'opacity-0' : 'opacity-100')}
        />
      ))}
      {spots.map(({ id, box, label, on, note }) => {
        const chosen = id === picked
        const look = cn(
          'absolute flex items-start justify-start p-[.35em] font-serif text-[0.8125rem] leading-none transition-[box-shadow,color] duration-base sm:p-[.55em] sm:text-[1rem]',
          on ? 'text-foreground' : 'text-background/75',
          chosen && 'shadow-[inset_0_0_0_2px_var(--brand)]',
          chosen && !on && 'shadow-[inset_0_0_0_2px_var(--brass)]',
        )
        return onPick ? (
          <Button key={id} type="button" variant="plain" size="none" aria-pressed={chosen} aria-label={note} onClick={() => onPick(id)} style={at(box)} className={cn(look, !chosen && 'hover:shadow-[inset_0_0_0_1px_var(--brass)]', 'active:scale-100')}>
            {label}
          </Button>
        ) : chosen ? (
          <span key={id} style={at(box)} className={look}>{label}</span>
        ) : null
      })}
    </div>
  )
}
