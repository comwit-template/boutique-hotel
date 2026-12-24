'use client'

import { useRef } from 'react'
import type { Box } from '@/lib/stay'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'

type Point = { x: number; y: number }
const round = (value: number) => Math.round(Math.min(100, Math.max(0, value)) * 10) / 10
const pointIn = (event: React.PointerEvent<HTMLElement>): Point => {
  const box = event.currentTarget.getBoundingClientRect()
  return { x: round(((event.clientX - box.left) / box.width) * 100), y: round(((event.clientY - box.top) / box.height) * 100) }
}
const place = ({ x, y, w, h }: Box) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` })

/** 건물 단면에서 방이 차지하는 자리를 끌어서 그린다. others 는 이미 정한 다른 자리다. */
export function BoxPicker({ label, image, value, others = [], onChange }: { label: string; image: ImageAsset; value: Box; others?: { name: string; box: Box }[]; onChange(box: Box): void }) {
  const from = useRef<Point | null>(null)
  return (
    <div className="space-y-2">
      <p className="text-label font-semibold">{label}</p>
      <p className="text-caption text-muted-foreground">방의 왼쪽 위에서 오른쪽 아래까지 끌어 주세요.</p>
      <div
        role="presentation"
        className="relative max-w-sm cursor-crosshair touch-none select-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = pointIn(event)
        }}
        onPointerMove={(event) => {
          const start = from.current
          if (!start) return
          const now = pointIn(event)
          const next = { x: Math.min(start.x, now.x), y: Math.min(start.y, now.y), w: round(Math.abs(start.x - now.x)), h: round(Math.abs(start.y - now.y)) }
          // 살짝 누른 것은 그린 것으로 치지 않는다.
          if (next.w > 2 && next.h > 2) onChange(next)
        }}
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
      >
        <img src={image.url} alt="건물 단면" draggable={false} className="block w-full" />
        {others.map(({ name, box }) => <Mark key={name} name={name} box={box} />)}
        <Mark name="여기" box={value} on />
      </div>
    </div>
  )
}

function Mark({ name, box, on }: { name: string; box: Box; on?: boolean }) {
  return (
    <span style={place(box)} className={cn('pointer-events-none absolute border-2 text-caption', on ? 'border-primary bg-primary/25 font-semibold text-primary' : 'border-foreground/40 text-soft-foreground')}>
      <span className="bg-background/80 px-1">{name}</span>
    </span>
  )
}

/** 첫 화면 사진에서 이름이 놓일 곳을 누른다. */
export function PointPicker({ label, image, value, name, onChange }: { label: string; image: ImageAsset; value: Point; name: string; onChange(point: Point): void }) {
  return (
    <div className="space-y-2">
      <p className="text-label font-semibold">{label}</p>
      <div role="presentation" className="relative w-fit cursor-crosshair overflow-hidden" onPointerDown={(event) => onChange(pointIn(event))}>
        <img src={image.url} alt="" draggable={false} className="block max-h-72 w-auto" />
        <span style={{ left: `${value.x}%`, top: `${value.y}%` }} className="pointer-events-none absolute -translate-1/2 bg-primary px-1.5 text-caption whitespace-nowrap text-primary-foreground">{name}</span>
      </div>
    </div>
  )
}
