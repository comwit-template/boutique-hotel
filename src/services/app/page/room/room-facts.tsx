'use client'

import { clockLabel, won, type Room, type Stay } from '@/lib/stay'
import { pageTitle, SectionView } from '@/services/app/_components'

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <h2 className="font-serif text-[1.125rem]">{title}</h2>
      <div className="text-body text-soft-foreground">{children}</div>
    </section>
  )
}

export function RoomFacts({ room, rooms, stay }: { room: Room; rooms: Room[]; stay: Stay }) {
  const facts = [['층', room.floor], ['창', room.view], ['크기', room.size], ['인원', room.basePeople === room.maxPeople ? `최대 ${room.maxPeople}명` : `기준 ${room.basePeople}명, 최대 ${room.maxPeople}명`]]
  return (
    <>
      <div className="mb-12 grid items-end gap-10 sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-12">
        <div>
          <h1 className={pageTitle}>{room.name}</h1>
          <p className="mt-3 font-serif text-[1.125rem] leading-relaxed text-soft-foreground">{room.tagline}</p>
          <dl className="mt-8 grid grid-cols-[3rem_1fr] gap-y-2.5 text-body">
            {facts.map(([name, value]) => (
              <div key={name} className="contents"><dt className="text-muted-foreground">{name}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        {/* 이 방에만 불을 켠 단면 */}
        <SectionView stay={stay} rooms={rooms} lit={(item) => item.id === room.id} picked={room.id} sizes="240px" className="max-w-60" />
      </div>
      <Part title="침대 구성">
        <ul className="space-y-1.5">
          {room.beds.map((bed) => (
            <li key={bed.name}><span className="text-foreground">{bed.name}</span>{bed.note ? <span className="ml-3 text-[0.8125rem] text-muted-foreground">{bed.note}</span> : null}</li>
          ))}
        </ul>
        {room.extraPrice ? <p className="mt-3 text-[0.8125rem]">기준 인원 {room.basePeople}명 초과 시 1인 1박당 {won(room.extraPrice)}이 추가됩니다.</p> : null}
      </Part>
      {room.facilities.length ? (
        <Part title="객실 시설">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {room.facilities.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </Part>
      ) : null}
      <Part title="이용 안내">
        <ul className="space-y-2.5">
          <li>입실 {clockLabel(stay.hours.checkIn)}부터 · 퇴실 {clockLabel(stay.hours.checkOut)}까지</li>
          {room.notes.map((note) => <li key={note}>{note}</li>)}
          {stay.house.map((guide) => <li key={guide.title}>{guide.text}</li>)}
        </ul>
      </Part>
    </>
  )
}
