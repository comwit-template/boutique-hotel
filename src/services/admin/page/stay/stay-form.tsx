'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { TimePicker } from '@/lib/components/ui/time-picker'
import { EXTRA_PER, questionsSchema, staySchema, type Stay } from '@/lib/stay'
import { AdminSection, BoxPicker, ImageField, NumberInput, PickChips, PointPicker, RowsEditor, TextInput } from '@/services/admin/_components'
import type { EditedQuestion, StayContent } from '@/services/admin/state/stay'

/** 어느 묶음이 잘못됐는지 사람이 읽는 이름으로 알려 준다. */
const PLACES: Record<string, string> = {
  name: '첫 화면', nameKo: '첫 화면', hero: '첫 화면', intro: '소개', section: '건물 단면', dining: '식당과 바', moments: '머무는 장면', hours: '시간',
  extras: '더할 것', bookableMonths: '예약 받기', house: '이용 안내', refund: '취소와 환불', location: '오시는 길', bank: '입금 계좌', contact: '연락처',
}
const KINDS = { choice: '고르기', text: '적기' } as const

export function StayForm({ initial, busy, onSave }: { initial: StayContent; busy: boolean; onSave(content: StayContent): Promise<void> }) {
  const [stay, setStay] = useState(initial.stay)
  const [questions, setQuestions] = useState<EditedQuestion[]>(initial.questions)
  const [error, setError] = useState<string | null>(null)
  /** 묶음 하나의 일부만 바꾼다. */
  const set = <K extends 'hero' | 'intro' | 'section' | 'dining' | 'hours' | 'location' | 'bank' | 'contact'>(key: K, change: Partial<Stay[K]>) => {
    setError(null)
    setStay((now) => ({ ...now, [key]: { ...now[key], ...change } }))
  }
  const put = (change: Partial<Stay>) => {
    setError(null)
    setStay((now) => ({ ...now, ...change }))
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const parsed = staySchema.safeParse({ ...stay, dining: { ...stay.dining, venues: stay.dining.venues.map((venue) => ({ ...venue, items: venue.items.map((item) => item.trim()).filter(Boolean) })) } })
    if (!parsed.success) {
      const [issue] = parsed.error.issues
      return setError(`${PLACES[String(issue.path[0])] ?? ''}: ${issue.message}`)
    }
    const asked = questionsSchema.safeParse(questions.map((question) => ({ ...question, options: question.kind === 'choice' ? question.options.map((option) => option.trim()).filter(Boolean) : [] })))
    if (!asked.success) return setError(`예약할 때 묻는 것: ${asked.error.issues[0].message}`)
    setError(null)
    await onSave({ stay: parsed.data, questions: asked.data })
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="호텔 이름" value={stay.name} onChange={(name) => put({ name })} />
          <TextInput label="한글 이름" value={stay.nameKo} onChange={(nameKo) => put({ nameKo })} />
        </div>
        <div className="flex flex-wrap gap-8">
          <ImageField label="넓은 화면 사진 (가로 16:9)" image={stay.hero.image} onChange={(image) => image && set('hero', { image })} />
          <ImageField label="휴대폰 사진 (세로 9:16)" image={stay.hero.mobileImage} onChange={(mobileImage) => mobileImage && set('hero', { mobileImage })} />
        </div>
        <div className="flex flex-wrap items-start gap-8">
          <PointPicker label="넓은 화면에서 이름을 놓을 곳" name={stay.name} image={stay.hero.image} value={stay.hero.spot} onChange={(spot) => set('hero', { spot })} />
          <PointPicker label="휴대폰에서 이름을 놓을 곳" name={stay.name} image={stay.hero.mobileImage} value={stay.hero.mobileSpot} onChange={(mobileSpot) => set('hero', { mobileSpot })} />
        </div>
      </AdminSection>

      <AdminSection title="소개">
        <TextInput label="제목" multiline value={stay.intro.title} onChange={(title) => set('intro', { title })} />
        <TextInput label="글" multiline value={stay.intro.text} onChange={(text) => set('intro', { text })} />
        <ImageField label="사진" image={stay.intro.image} onChange={(image) => image && set('intro', { image })} />
      </AdminSection>

      <AdminSection title="건물 단면" description="방마다의 자리는 객실과 사진에서 정해요.">
        <TextInput label="제목" multiline value={stay.section.title} onChange={(title) => set('section', { title })} />
        <ImageField label="단면 그림" image={stay.section.image} onChange={(image) => image && set('section', { image })} />
      </AdminSection>

      <AdminSection title="식당과 바">
        <TextInput label="제목" value={stay.dining.title} onChange={(title) => set('dining', { title })} />
        <RowsEditor rows={stay.dining.venues} noun="곳" blank={() => ({ name: '', floor: '1층', hours: '', text: '', items: [], image: stay.intro.image, box: { x: 40, y: 80, w: 20, h: 10 } })} onChange={(venues) => set('dining', { venues })}>
          {(venue, change) => (
            <>
              <TextInput label="이름" value={venue.name} onChange={(name) => change({ name })} />
              <TextInput label="층" value={venue.floor} onChange={(floor) => change({ floor })} />
              <TextInput label="여는 시간" value={venue.hours} onChange={(hours) => change({ hours })} />
              <TextInput label="소개" multiline value={venue.text} onChange={(text) => change({ text })} />
              <TextInput label="내는 것" multiline helperText="한 줄에 하나씩 적어 주세요." value={venue.items.join('\n')} onChange={(value) => change({ items: value.split('\n') })} />
              <ImageField label="사진" image={venue.image} onChange={(image) => image && change({ image })} />
              <BoxPicker label="건물 단면에서의 자리" image={stay.section.image} value={venue.box} onChange={(box) => change({ box })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="머무는 장면">
        <RowsEditor rows={stay.moments} noun="장면" blank={() => ({ text: '', image: stay.intro.image })} onChange={(moments) => put({ moments })}>
          {(scene, change) => (
            <>
              <TextInput label="글" value={scene.text} onChange={(text) => change({ text })} />
              <ImageField label="사진 (세로 4:5)" image={scene.image} onChange={(image) => image && change({ image })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="예약 받기">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="입실 시간"><TimePicker value={stay.hours.checkIn} onChange={(checkIn) => set('hours', { checkIn })} className="h-11 bg-card" /></TextField>
          <TextField label="퇴실 시간"><TimePicker value={stay.hours.checkOut} onChange={(checkOut) => set('hours', { checkOut })} className="h-11 bg-card" /></TextField>
          <NumberInput label="몇 달 뒤까지" unit="달" value={stay.bookableMonths} onChange={(bookableMonths) => put({ bookableMonths })} />
        </div>
      </AdminSection>

      <AdminSection title="더할 것" description="예약할 때 손님이 고르면 값이 더해져요.">
        <RowsEditor rows={stay.extras} noun="더할 것" blank={() => ({ id: crypto.randomUUID(), name: '', note: '', price: 0, per: 'stay' as const, checkOut: '' })} onChange={(extras) => put({ extras })}>
          {(extra, change) => (
            <>
              <TextInput label="이름" value={extra.name} onChange={(name) => change({ name })} />
              <TextInput label="덧붙이는 말" value={extra.note} onChange={(note) => change({ note })} />
              <NumberInput label="값" unit="원" value={extra.price} onChange={(price) => change({ price })} />
              <PickChips label="세는 방법" options={Object.values(EXTRA_PER)} value={EXTRA_PER[extra.per]} onChange={(label) => change({ per: (Object.keys(EXTRA_PER) as (keyof typeof EXTRA_PER)[]).find((key) => EXTRA_PER[key] === label) })} />
              <Label className="flex min-h-11 items-center gap-2.5 text-label"><Checkbox checked={extra.checkOut !== ''} onCheckedChange={(on) => change({ checkOut: on === true ? stay.hours.checkOut : '' })} /> 고르면 퇴실 시간이 늦어져요</Label>
              {extra.checkOut ? <TextField label="바뀌는 퇴실 시간"><TimePicker value={extra.checkOut} onChange={(checkOut) => change({ checkOut })} className="h-11 bg-card" /></TextField> : null}
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="예약할 때 묻는 것" description="이름과 전화번호, 부탁할 말은 늘 물어요.">
        <RowsEditor rows={questions} noun="질문" blank={() => ({ id: null, label: '', kind: 'choice' as const, options: ['', ''], required: false })} onChange={setQuestions}>
          {(question, change) => (
            <>
              <TextInput label="질문" value={question.label} onChange={(label) => change({ label })} />
              <PickChips label="답하는 방법" options={Object.values(KINDS)} value={KINDS[question.kind]} onChange={(label) => change({ kind: label === KINDS.choice ? 'choice' : 'text' })} />
              {question.kind === 'choice' ? <TextInput label="고를 것" multiline helperText="한 줄에 하나씩 적어 주세요." value={question.options.join('\n')} onChange={(value) => change({ options: value.split('\n') })} /> : null}
              <Label className="flex min-h-11 items-center gap-2.5 self-end text-label"><Checkbox checked={question.required} onCheckedChange={(required) => change({ required: required === true })} /> 꼭 답해야 해요</Label>
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="이용 안내">
        <Guides rows={stay.house} noun="안내" onChange={(house) => put({ house })} />
      </AdminSection>

      <AdminSection title="취소와 환불">
        <RowsEditor rows={stay.refund} noun="규정" blank={() => ({ when: '', rule: '' })} onChange={(refund) => put({ refund })}>
          {(row, change) => (
            <>
              <TextInput label="언제까지" value={row.when} onChange={(when) => change({ when })} />
              <TextInput label="얼마나" value={row.rule} onChange={(rule) => change({ rule })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="오시는 길">
        <TextInput label="제목" multiline value={stay.location.title} onChange={(title) => set('location', { title })} />
        <TextInput label="주소" value={stay.location.address} onChange={(address) => set('location', { address })} />
        <TextInput label="지도 주소" value={stay.location.mapUrl} placeholder="https://" helperText="네이버나 카카오 지도의 공유 주소를 넣으면 지도 단추가 생겨요." onChange={(mapUrl) => set('location', { mapUrl })} />
        <ImageField label="호텔 앞 사진" image={stay.location.image} onChange={(image) => image && set('location', { image })} />
        <Guides rows={stay.location.guides} noun="오는 방법" onChange={(list) => set('location', { guides: list })} />
      </AdminSection>

      <AdminSection title="입금 계좌">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="은행" value={stay.bank.bank} onChange={(bank) => set('bank', { bank })} />
          <TextInput label="계좌번호" value={stay.bank.account} onChange={(account) => set('bank', { account })} />
          <TextInput label="예금주" value={stay.bank.holder} onChange={(holder) => set('bank', { holder })} />
        </div>
      </AdminSection>

      <AdminSection title="연락처와 사업자 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="전화" value={stay.contact.phone} onChange={(phone) => set('contact', { phone })} />
          <TextInput label="받는 시간" value={stay.contact.hours} onChange={(hours) => set('contact', { hours })} />
          <TextInput label="이메일" value={stay.contact.email} onChange={(email) => set('contact', { email })} />
          <TextInput label="대표" value={stay.contact.owner} onChange={(owner) => set('contact', { owner })} />
          <TextInput label="사업자등록번호" value={stay.contact.businessNumber} onChange={(businessNumber) => set('contact', { businessNumber })} />
          <TextInput label="숙박업 신고번호" value={stay.contact.lodgingNumber} onChange={(lodgingNumber) => set('contact', { lodgingNumber })} />
        </div>
      </AdminSection>

      <div className="sticky bottom-0 z-sticky -mx-5 border-t border-border bg-background px-5 py-4 sm:-mx-8 sm:px-8">
        {error ? <p role="alert" className="mb-3 text-label text-destructive">{error}</p> : null}
        <Button type="submit" disabled={busy} className="h-12 w-full sm:w-48">{busy ? '저장하는 중…' : '저장'}</Button>
      </div>
    </form>
  )
}

function Guides({ rows, noun, onChange }: { rows: Stay['house']; noun: string; onChange(rows: Stay['house']): void }) {
  return (
    <RowsEditor rows={rows} noun={noun} blank={() => ({ title: '', text: '' })} onChange={onChange}>
      {(row, change) => (
        <>
          <TextInput label="제목" value={row.title} onChange={(title) => change({ title })} />
          <TextInput label="내용" multiline value={row.text} onChange={(text) => change({ text })} />
        </>
      )}
    </RowsEditor>
  )
}
