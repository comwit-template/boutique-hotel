import type { ImageAsset } from '@/lib/image'
import type { QuestionInput, RoomInput, Stay } from '@/lib/stay'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. */
const image = (name: string, width: number, height: number): ImageAsset => ({ url: `/stay/${name}.webp`, width, height, thumb: `/stay/${name}-s.webp` })
const wide = (name: string) => image(name, 1536, 1024)
const tall = (name: string) => image(name, 1024, 1280)

export const stay: Stay = {
  name: 'The Fernsby',
  nameKo: '더 펀즈비',
  hero: { image: image('stair', 1672, 941), spot: { x: 49.4, y: 60 }, mobileImage: image('stair-tall', 992, 1586), mobileSpot: { x: 49.4, y: 51.2 } },
  intro: {
    title: '계단 하나에\n방 여섯 개',
    text: '오래된 저택을 고쳐 2층부터 4층까지 한 층에 객실을 두 개씩 마련했습니다. 서쪽 창은 골목을, 동쪽 창은 안뜰을 마주합니다. 엘리베이터가 없어 짐은 객실까지 옮겨 드립니다.',
    image: wide('lobby'),
  },
  section: { title: '층별 객실과 요금', image: image('section', 1122, 1402) },
  dining: {
    title: '식당과 바',
    venues: [
      {
        name: 'The Morning Room',
        floor: '1층',
        hours: '오전 7시 30분 – 10시 30분',
        text: '조식 전용 식당으로 테이블은 네 개입니다. 빈자리가 있으면 투숙객이 아닌 분도 이용하실 수 있습니다.',
        items: ['반숙 달걀과 버터 토스트', '제철 과일과 요거트', '감자 수프', '커피와 홍차'],
        image: wide('dining'),
        box: { x: 7.6, y: 75.6, w: 27.5, h: 18.4 },
      },
      {
        name: 'Bar Fernsby',
        floor: '1층',
        hours: '오후 5시 – 밤 12시',
        text: '계단 옆 네 좌석의 바입니다. 칵테일과 무알코올 음료를 함께 준비합니다.',
        items: ['베르무트 온더록스', '네그로니', '무알코올 석류 토닉', '치즈와 크래커'],
        image: tall('bar'),
        box: { x: 64.3, y: 75.6, w: 28, h: 18.4 },
      },
    ],
  },
  moments: [
    { text: '입실할 때 드리는 황동 열쇠', image: tall('key') },
    { text: '층마다 두 객실이 함께 쓰는 복도', image: tall('corridor') },
    { text: '다림질한 침구', image: wide('linen') },
  ],
  hours: { checkIn: '15:00', checkOut: '11:00' },
  extras: [
    { id: 'breakfast', name: '조식', note: '1층 The Morning Room', price: 22000, per: 'person', checkOut: '' },
    { id: 'late', name: '늦은 퇴실', note: '오전 11시에서 오후 2시로 연장', price: 40000, per: 'stay', checkOut: '14:00' },
  ],
  bookableMonths: 4,
  house: [
    { title: '짐 보관', text: '입실 전과 퇴실 후에도 1층에서 짐을 맡아 드립니다.' },
    { title: '계단', text: '엘리베이터가 없어 짐은 객실까지 옮겨 드립니다. 계단 이용이 불편한 분께는 2층 객실을 권합니다.' },
    { title: '조용한 시간', text: '계단을 통해 다른 층까지 소리가 들립니다. 밤 11시부터는 목소리를 낮춰 주세요.' },
    { title: '담배', text: '실내는 금연입니다. 흡연 구역은 안뜰에 있습니다.' },
  ],
  refund: [
    { when: '입실 ○일 전까지', rule: '전액 환불' },
    { when: '이후', rule: '호텔 환불 규정에 따릅니다.' },
  ],
  location: {
    title: '골목 안쪽,\n버건디 차양 아래',
    address: '○○시 ○○구 뒷골목길 12',
    image: wide('lane'),
    mapUrl: '',
    guides: [
      { title: '지하철', text: '○○역 3번 출구에서 도보 약 7분입니다. 큰길에서 두 번째 골목으로 들어오세요.' },
      { title: '자가용', text: '호텔 앞 골목에는 주차할 수 없습니다. 길 건너 공영 주차장을 이용해 주세요.' },
      { title: '밤 11시 이후 도착', text: '밤 11시 이후에는 현관을 잠급니다. 도착 후 전화 주시면 문을 열어 드립니다.' },
    ],
  },
  bank: { bank: '○○은행', account: '000-000-000000', holder: '더 펀즈비' },
  contact: {
    phone: '010-0000-0000',
    hours: '오전 9시 – 오후 9시',
    email: '',
    owner: '',
    businessNumber: '',
    lodgingNumber: '',
  },
}

const week = (weekdays: number, friday: number, saturday: number): RoomInput['rates'] =>
  [weekdays, weekdays, weekdays, weekdays, weekdays, friday, saturday].map((price, day) => ({ day: String(day), open: true, price }))

const photos = (number: number) => [wide(`r${number}-bed`), wide(`r${number}-detail`), wide(`r${number}-bath`)]
/** 단면 그림에서 방의 자리. 왼쪽은 골목, 오른쪽은 안뜰이다. */
const left = (y: number, h: number) => ({ x: 7.6, y, w: 27.5, h })
const right = (y: number, h: number) => ({ x: 64.3, y, w: 28, h })
const common = ['캡슐 커피와 홍차', '냉난방기', '무선 인터넷', '수건과 목욕 가운']

/** 객실. slug 는 주소(/rooms/21)에 쓴다. */
export const rooms: (RoomInput & { slug: string })[] = [
  {
    slug: '41',
    name: 'Room 41',
    tagline: '침대에서 하늘이 보이는 천창 객실',
    size: '24㎡',
    floor: '4층',
    view: '서쪽, 골목 쪽 창과 천창',
    box: left(15.1, 20),
    photos: photos(41),
    beds: [{ name: '더블 침대 1개', note: '낮은 침대' }],
    facilities: ['천창과 전동 가리개', '천창 아래 욕조', ...common],
    notes: ['비 오는 날에는 천창을 두드리는 빗소리가 들립니다.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(230000, 260000, 310000),
    active: true,
  },
  {
    slug: '42',
    name: 'Room 42',
    tagline: '벨벳 소파가 놓인 가장 넓은 방',
    size: '42㎡',
    floor: '4층',
    view: '동쪽, 안뜰 쪽 큰 창',
    box: right(15.1, 20),
    photos: photos(42),
    beds: [
      { name: '킹 침대 1개', note: '2인용' },
      { name: '소파 침대', note: '3인 이상 투숙 시 준비' },
    ],
    facilities: ['벨벳 소파와 낮은 탁자', '창가의 타원형 욕조', '아기 침대 가능', ...common],
    notes: ['아기 침대가 필요하시면 예약 시 요청 사항에 적어 주세요.'],
    basePeople: 2, maxPeople: 4, extraPrice: 45000, minNights: 1, maxNights: 14,
    rates: week(390000, 440000, 520000),
    active: true,
  },
  {
    slug: '31',
    name: 'Room 31',
    tagline: '골목이 보이는 서재형 객실',
    size: '30㎡',
    floor: '3층',
    view: '서쪽, 골목 쪽 창',
    box: left(36.6, 18.4),
    photos: photos(31),
    beds: [{ name: '더블 침대 1개', note: '2인용' }],
    facilities: ['키 큰 책장', '1인용 벨벳 의자', '대리석 샤워실', ...common],
    notes: ['벽난로는 장식용입니다.', '객실에 비치한 책은 1층에서도 읽으실 수 있습니다.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(270000, 300000, 360000),
    active: true,
  },
  {
    slug: '32',
    name: 'Room 32',
    tagline: '안뜰이 보이는 창가 욕조와 더블 침대',
    size: '32㎡',
    floor: '3층',
    view: '동쪽, 안뜰 쪽 창',
    box: right(36.6, 18.4),
    photos: photos(32),
    beds: [{ name: '더블 침대 1개', note: '2인용' }],
    facilities: ['방 안의 독립 욕조', '벨벳 가림 커튼', '입욕제', ...common],
    notes: ['침실 안의 욕조는 커튼으로 가릴 수 있습니다.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(290000, 330000, 390000),
    active: true,
  },
  {
    slug: '21',
    name: 'Room 21',
    tagline: '골목을 마주한 두 창 사이의 호두나무 책상',
    size: '26㎡',
    floor: '2층',
    view: '서쪽, 골목 쪽 창 두 개',
    box: left(56.3, 17.8),
    photos: photos(21),
    beds: [{ name: '퀸 침대 1개', note: '2인용' }],
    facilities: ['호두나무 책상', '대리석 세면대', '유리 샤워실', ...common],
    notes: ['아침에는 골목 상점들이 문을 여는 소리가 들립니다.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(210000, 240000, 290000),
    active: true,
  },
  {
    slug: '22',
    name: 'Room 22',
    tagline: '아침 햇살이 드는 동향 트윈룸',
    size: '28㎡',
    floor: '2층',
    view: '동쪽, 안뜰 쪽 창',
    box: right(56.3, 17.8),
    photos: photos(22),
    beds: [
      { name: '싱글 침대 2개', note: '요청 시 붙여 드립니다' },
      { name: '간이침대', note: '3인 투숙 시 준비' },
    ],
    facilities: ['창가의 둥근 탁자', '긴 돌 세면대', ...common],
    notes: ['침대를 붙여 쓰실 분은 예약 시 요청 사항에 적어 주세요.'],
    basePeople: 2, maxPeople: 3, extraPrice: 45000, minNights: 1, maxNights: 14,
    rates: week(220000, 250000, 300000),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'arrival', label: '도착 예정 시간', kind: 'choice', options: ['오후 3–6시', '오후 6–9시', '오후 9시 이후'], required: true },
  { id: 'food', label: '드실 수 없는 음식 (선택)', kind: 'text', options: [], required: false },
]
