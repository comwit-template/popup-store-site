import type { ImageAsset } from '@/lib/image'
import type { SiteContent } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 사이트이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 행사, 브랜드, 물건, 가격은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 * 주소와 연락처는 자리표시다.
 */

/** `public/site/` 의 사진. 목록과 관리자에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, width: number, height: number): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const square = (name: string) => photo(name, 1440, 1440)
const wide = (name: string) => photo(name, 1440, 960)

export const content: SiteContent = {
  event: { name: 'Three Days Only', intro: '날마다 다른 물건을 파는 사흘짜리 가게' },
  days: [
    {
      date: '2027-04-09',
      title: '식탁에 놓는 것',
      open: '11:00',
      close: '20:00',
      capacity: 12,
      closed: [],
      photo: photo('fri', 687, 1440),
      photoLabel: '손으로 빚은 흰 도자기 주전자',
    },
    {
      date: '2027-04-10',
      title: '입고 드는 것',
      open: '11:00',
      close: '20:00',
      capacity: 16,
      closed: [],
      photo: photo('sat', 858, 1440),
      photoLabel: '검은 가죽 첼시 부츠',
    },
    {
      date: '2027-04-11',
      title: '방에 두는 것',
      open: '11:00',
      close: '17:00',
      capacity: 12,
      closed: [],
      photo: photo('sun', 781, 1440),
      photoLabel: '벽돌색 철제 테이블 조명',
    },
  ],
  brands: [
    {
      name: 'Ordinary Pour',
      kind: '그릇',
      body: '물레로 빚은 흰 그릇만 만들어요. 크기가 조금씩 달라서 직접 들어 보고 고르시면 좋아요.',
      items: [
        { name: '긴 목 주전자', price: '128,000원' },
        { name: '손잡이 없는 컵', price: '32,000원' },
        { name: '크림 그릇', price: '38,000원' },
      ],
      days: [0],
      photo: square('pour'),
    },
    {
      name: 'Salt & Later',
      kind: '소금과 후추',
      body: '검게 칠한 나무 그라인더와 굵은 소금이에요. 갈리는 굵기를 테이블에서 맞춰 볼 수 있어요.',
      items: [
        { name: '후추 그라인더', price: '64,000원' },
        { name: '소금 단지', price: '29,000원' },
        { name: '굵은 소금 200g', price: '12,000원' },
      ],
      days: [0],
      photo: square('salt'),
    },
    {
      name: 'Third Slice',
      kind: '식빵',
      body: '식빵 한 가지만 구워요. 오전과 오후에 한 번씩 나와요.',
      items: [
        { name: '우유 식빵', price: '9,000원' },
        { name: '두 쪽과 버터', price: '5,000원' },
      ],
      days: [0],
      photo: square('slice'),
    },
    {
      name: 'Walk Late',
      kind: '구두',
      body: '검은 구두 세 가지를 230부터 290까지 가져와요. 신어 보고 맞는 크기로 주문할 수 있어요.',
      items: [
        { name: '첼시 부츠', price: '298,000원' },
        { name: '로퍼', price: '238,000원' },
        { name: '구두 솔', price: '18,000원' },
      ],
      days: [1],
      photo: square('walk'),
    },
    {
      name: 'Low Brim',
      kind: '모자',
      body: '챙이 낮은 면 모자예요. 머리 둘레를 재고 끈 길이를 맞춰 드려요.',
      items: [
        { name: '흰 면 모자', price: '46,000원' },
        { name: '검은 면 모자', price: '46,000원' },
      ],
      days: [1],
      photo: square('brim'),
    },
    {
      name: 'Side Errand',
      kind: '가방',
      body: '왁스를 먹인 천으로 만든 작은 어깨 가방이에요. 끈 길이는 그 자리에서 줄여 드려요.',
      items: [
        { name: '작은 어깨 가방', price: '89,000원' },
        { name: '열쇠 끈', price: '15,000원' },
      ],
      days: [1],
      photo: square('pocket'),
    },
    {
      name: 'Nap Dept.',
      kind: '담요',
      body: '두꺼운 양모 담요 한 가지를 세 가지 색으로 가져와요. 소파에 앉아 덮어 볼 수 있어요.',
      items: [
        { name: '양모 담요', price: '148,000원' },
        { name: '무릎 담요', price: '79,000원' },
      ],
      days: [2],
      photo: square('nap'),
    },
    {
      name: 'Nine Watt',
      kind: '조명',
      body: '벽돌색 철제 조명이에요. 어두운 방을 하나 만들어 켜 두었어요.',
      items: [
        { name: '큰 테이블 조명', price: '176,000원' },
        { name: '작은 테이블 조명', price: '98,000원' },
        { name: '9W 전구', price: '8,000원' },
      ],
      days: [2],
      photo: square('watt'),
    },
    {
      name: 'Long Wick',
      kind: '초',
      body: '향이 없는 검은 초예요. 굵기에 따라 타는 시간이 달라요.',
      items: [
        { name: '굵은 초 큰 것', price: '34,000원' },
        { name: '굵은 초 작은 것', price: '22,000원' },
      ],
      days: [2],
      photo: square('wick'),
    },
    {
      name: 'Blank Press',
      kind: '포스터',
      body: '벽에 붙은 포스터 세 장을 찍는 곳이에요. 입구 옆에서 사흘 내내 만나요.',
      items: [
        { name: '요일 포스터', price: '15,000원' },
        { name: '세 장 묶음', price: '39,000원' },
      ],
      days: [0, 1, 2],
      photo: square('press'),
    },
  ],
  visit: {
    note: '30분마다 들어오고, 안에서는 천천히 보셔도 돼요.',
    maxParty: 4,
    deleteAfter: '2027-05-11',
  },
  guide: {
    photo: wide('bags'),
    rows: [
      { label: '입장', body: '입구에서 입장권의 번호를 보여 주세요. 10분 늦어도 들어올 수 있어요.' },
      { label: '결제', body: '브랜드마다 따로 계산해요. 카드와 간편결제를 받아요.' },
      { label: '포장', body: '산 물건은 벽돌색, 흰색, 검은색 가운데 고른 봉투에 담아 드려요.' },
      { label: '교환', body: '행사 동안에는 산 곳에서, 끝난 뒤에는 브랜드로 연락해 주세요.' },
    ],
  },
  place: {
    name: '○○로 1층 빈 가게',
    address: '서울특별시 성동구 ○○로 00',
    photos: [wide('front'), wide('table'), wide('door'), wide('peel')],
    tall: photo('front-tall', 1152, 1440),
    guides: [
      { label: '지하철', body: '○○역 0번 출구에서 걸어서 5분이에요.' },
      { label: '주차', body: '주차할 자리가 없어요. 대중교통을 이용해 주세요.' },
      { label: '입구', body: '턱이 없는 문이라 휠체어와 유아차가 그대로 들어와요.' },
    ],
  },
  contact: {
    phone: '010-0000-0000',
    email: 'hello@example.com',
    instagram: '',
    host: '쓰리데이즈온리',
  },
  share: {
    title: 'Three Days Only',
    description: '4월 9일부터 11일까지, 날마다 다른 물건을 파는 사흘짜리 가게',
    image: { url: '/og.png', width: 1200, height: 630 },
  },
  sections: [
    { kind: 'brands', on: true },
    { kind: 'visit', on: true },
    { kind: 'guide', on: true },
    { kind: 'place', on: true },
  ],
}
