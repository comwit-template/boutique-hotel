'use server'

import { peopleProblem, quote, rangeProblem } from '@/lib/booking'
import { bookingCode, bookingSchema, leaveAnswer, pickExtras, readAnswers } from '@/lib/stay'
import { ActionError, createAction } from '@/lib/utils'
import { bookingRepository, questionRepository, resourceRepository } from '@/server/repository'
import { bookableRange, presentBooking, presentRoom, readNights, readStay, stayAction } from '@/server/stay'
import type { BookingAPI } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 번호로 한 시간에 받을 신청과, 홈페이지 전체가 한 시간에 받을 신청. */
const PER_PHONE = 5
const PER_SITE = 60

const _create: BookingAPI['create'] = (request) =>
  stayAction(async () => {
    const { roomId, start, end, people, agreed: _agreed, answers, extras: wanted, total, ...guest } = bookingSchema.parse(request)
    const [stay, resource, questions] = await Promise.all([
      readStay(),
      resourceRepository.findById(roomId),
      questionRepository.findAll(),
    ])
    if (!resource?.active || resource.unit !== 'night') throw new ActionError('현재 예약할 수 없는 객실입니다.')

    const { today, until } = bookableRange(stay)
    const nights = (await readNights([roomId], today, until)).get(roomId)!
    const room = presentRoom(resource, [])
    const problem = rangeProblem(room, nights, { start, end }, today) ?? peopleProblem(room, people)
    if (problem) throw new ActionError(problem)
    const read = readAnswers(questions, answers)
    if ('error' in read) throw new ActionError(read.error)
    const extras = pickExtras(stay.extras, wanted)
    if (!extras) throw new ActionError('추가 서비스가 변경됐습니다. 다시 선택해 주세요.')
    const price = quote(room, nights, { start, end }, people, extras)
    if (price.total !== total) throw new ActionError('요금이 변경됐습니다. 숙박일과 총액을 다시 확인해 주세요.')

    const since = new Date(Date.now() - HOUR)
    const [samePhone, all] = await Promise.all([
      bookingRepository.countSince(since, guest.phone),
      bookingRepository.countSince(since),
    ])
    if (samePhone >= PER_PHONE || all >= PER_SITE)
      throw new ActionError('지금은 예약 신청을 받을 수 없습니다. 전화로 문의해 주세요.')

    const id = await bookingRepository.create('night', {
      ...guest,
      code: bookingCode(),
      resourceId: roomId,
      startsAt: start,
      endsAt: end,
      people,
      answers: JSON.stringify([...read.answers, ...leaveAnswer(extras)]),
      lines: JSON.stringify(price.lines),
      total,
    })
    if (!id) throw new ActionError('선택한 날짜에 예약이 마감됐습니다. 다른 날짜를 선택해 주세요.')
    return presentBooking((await bookingRepository.findById(id))!)
  })

export const create = createAction(_create)
