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
    text: '뒷골목의 오래된 저택을 작은 호텔로 고쳤어요. 문을 열면 천창까지 뚫린 계단이 먼저 보이고, 방은 한 층에 두 개씩만 있어요.',
    image: wide('lobby'),
  },
  section: { title: '불 켜진 방이\n빈 방이에요', image: image('section', 1122, 1402) },
  dining: {
    title: '식당과 바',
    venues: [
      {
        name: 'The Morning Room',
        floor: '1층',
        hours: '오전 7시 30분 – 10시 30분',
        text: '골목 쪽 창가에 식탁이 네 개 있어요. 아침에만 문을 열고, 묵는 분이 아니어도 자리가 있으면 드실 수 있어요.',
        items: ['반숙 달걀과 버터 토스트', '제철 과일과 요거트', '감자 수프', '커피와 홍차'],
        image: wide('dining'),
        box: { x: 7.6, y: 75.6, w: 27.5, h: 18.4 },
      },
      {
        name: 'Bar Fernsby',
        floor: '1층',
        hours: '오후 5시 – 밤 12시',
        text: '계단 옆 작은 바예요. 의자가 네 개뿐이라 조용히 한 잔 마시고 올라가기 좋아요.',
        items: ['베르무트 온더록스', '네그로니', '무알코올 석류 토닉', '치즈와 크래커'],
        image: tall('bar'),
        box: { x: 64.3, y: 75.6, w: 28, h: 18.4 },
      },
    ],
  },
  moments: [
    { text: '카드 대신 황동 열쇠를 드려요', image: tall('key') },
    { text: '복도 끝까지 카펫이 이어져요', image: tall('corridor') },
    { text: '이불은 빳빳하게 다려 놓아요', image: wide('linen') },
  ],
  hours: { checkIn: '15:00', checkOut: '11:00' },
  extras: [
    { id: 'breakfast', name: '아침 식사', note: '1층 The Morning Room에서 드세요', price: 22000, per: 'person', checkOut: '' },
    { id: 'late', name: '늦은 퇴실', note: '오후 2시까지 방을 쓰실 수 있어요', price: 40000, per: 'stay', checkOut: '14:00' },
  ],
  bookableMonths: 4,
  house: [
    { title: '입실과 퇴실', text: '입실은 오후 3시부터, 퇴실은 오전 11시까지예요. 짐은 그 전후로도 1층에서 맡아 드려요.' },
    { title: '계단', text: '승강기가 없어요. 짐은 방까지 들어 드리고, 계단이 불편하면 2층 방을 권해 드려요.' },
    { title: '조용한 시간', text: '계단이 뚫려 있어 소리가 위아래로 잘 들려요. 밤 11시부터는 목소리를 낮춰 주세요.' },
    { title: '담배', text: '건물 안에서는 피울 수 없어요. 안뜰에 자리가 있어요.' },
  ],
  refund: [
    { when: '입실 ○일 전까지', rule: '모두 돌려드려요 (견본)' },
    { when: '그 뒤', rule: '호텔이 정한 기준으로 돌려드려요 (견본)' },
  ],
  location: {
    title: '골목 안쪽,\n버건디 차양 아래',
    address: '○○시 ○○구 뒷골목길 12 (견본 주소)',
    image: wide('lane'),
    mapUrl: '',
    guides: [
      { title: '지하철로', text: '○○역 3번 출구에서 걸어서 7분쯤 걸려요. 큰길에서 두 번째 골목으로 들어오세요.' },
      { title: '차로', text: '골목이 좁아 문 앞에는 세울 수 없어요. 길 건너 공영 주차장을 이용해 주세요.' },
      { title: '늦게 도착할 때', text: '밤 11시가 넘으면 바깥문을 잠가요. 도착해서 전화 주시면 내려와 열어 드려요.' },
    ],
  },
  bank: { bank: '○○은행', account: '000-000-000000', holder: '더 펀즈비(견본)' },
  contact: {
    phone: '010-0000-0000',
    hours: '오전 9시 – 오후 9시',
    email: '',
    owner: '홍길동',
    businessNumber: '000-00-00000',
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
    tagline: '누우면 천창으로 하늘이 보여요',
    size: '24㎡',
    floor: '4층',
    view: '서쪽, 골목 쪽 창과 천창',
    box: left(15.1, 20),
    photos: photos(41),
    beds: [{ name: '더블 침대 하나', note: '낮은 침대' }],
    facilities: ['천창과 전동 가리개', '천창 아래 욕조', ...common],
    notes: ['비가 오면 천창에 빗소리가 들려요.'],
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
      { name: '킹 침대 하나', note: '둘이 넉넉히' },
      { name: '소파 침대', note: '세 분부터 펴 드려요' },
    ],
    facilities: ['벨벳 소파와 낮은 탁자', '창가의 타원형 욕조', '아기 침대 가능', ...common],
    notes: ['아기 침대는 부탁할 말에 적어 주세요.'],
    basePeople: 2, maxPeople: 4, extraPrice: 45000, minNights: 1, maxNights: 14,
    rates: week(390000, 440000, 520000),
    active: true,
  },
  {
    slug: '31',
    name: 'Room 31',
    tagline: '책장과 벽난로 사이에서 쉬는 방',
    size: '30㎡',
    floor: '3층',
    view: '서쪽, 골목 쪽 창',
    box: left(36.6, 18.4),
    photos: photos(31),
    beds: [{ name: '더블 침대 하나', note: '둘이 넉넉히' }],
    facilities: ['키 큰 책장', '1인용 벨벳 의자', '대리석 샤워실', ...common],
    notes: ['벽난로는 장식이라 불을 피우지 않아요.', '책은 1층까지 들고 내려가셔도 돼요.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(270000, 300000, 360000),
    active: true,
  },
  {
    slug: '32',
    name: 'Room 32',
    tagline: '창가에 욕조가 있는 방',
    size: '32㎡',
    floor: '3층',
    view: '동쪽, 안뜰 쪽 창',
    box: right(36.6, 18.4),
    photos: photos(32),
    beds: [{ name: '더블 침대 하나', note: '둘이 넉넉히' }],
    facilities: ['방 안의 독립 욕조', '벨벳 가림 커튼', '입욕제', ...common],
    notes: ['욕조가 침실 안에 있어요. 커튼을 치면 가려져요.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(290000, 330000, 390000),
    active: true,
  },
  {
    slug: '21',
    name: 'Room 21',
    tagline: '긴 창 두 개 사이에 책상이 있어요',
    size: '26㎡',
    floor: '2층',
    view: '서쪽, 골목 쪽 창 두 개',
    box: left(56.3, 17.8),
    photos: photos(21),
    beds: [{ name: '퀸 침대 하나', note: '둘이 넉넉히' }],
    facilities: ['호두나무 책상', '대리석 세면대', '유리 샤워실', ...common],
    notes: ['골목 쪽이라 아침에 가게 문 여는 소리가 들려요.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(210000, 240000, 290000),
    active: true,
  },
  {
    slug: '22',
    name: 'Room 22',
    tagline: '아침 해가 먼저 드는 트윈 방',
    size: '28㎡',
    floor: '2층',
    view: '동쪽, 안뜰 쪽 창',
    box: right(56.3, 17.8),
    photos: photos(22),
    beds: [
      { name: '싱글 침대 둘', note: '붙여 드릴 수 있어요' },
      { name: '간이침대', note: '세 분일 때 놓아 드려요' },
    ],
    facilities: ['창가의 둥근 탁자', '긴 돌 세면대', ...common],
    notes: ['침대를 붙이려면 부탁할 말에 적어 주세요.'],
    basePeople: 2, maxPeople: 3, extraPrice: 45000, minNights: 1, maxNights: 14,
    rates: week(220000, 250000, 300000),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'arrival', label: '언제쯤 도착하세요?', kind: 'choice', options: ['오후 3–6시', '오후 6–9시', '9시 넘어서'], required: true },
  { id: 'food', label: '못 드시는 음식이 있나요?', kind: 'text', options: [], required: false },
]
