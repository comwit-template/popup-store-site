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
  event: { name: 'Three Days Only', intro: '요일별로 참여 브랜드와 상품 가격을 확인하고 입장 시간을 선택하세요.' },
  days: [
    {
      date: '2027-04-09',
      title: '그릇 · 소금 · 식빵',
      open: '11:00',
      close: '20:00',
      capacity: 12,
      closed: [],
      photo: photo('fri', 687, 1440),
      photoLabel: '손으로 빚은 흰 도자기 주전자',
    },
    {
      date: '2027-04-10',
      title: '구두 · 모자 · 가방',
      open: '11:00',
      close: '20:00',
      capacity: 16,
      closed: [],
      photo: photo('sat', 858, 1440),
      photoLabel: '검은 가죽 첼시 부츠',
    },
    {
      date: '2027-04-11',
      title: '담요 · 조명 · 초',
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
      body: '물레로 빚은 흰 그릇은 크기가 조금씩 다릅니다. 직접 들어 보고 손에 맞는 그릇을 고르세요.',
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
      body: '검은 나무 그라인더로 후추를 갈아 보며 굵기를 조절할 수 있습니다.',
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
      body: '우유 식빵을 오전과 오후에 한 번씩 굽습니다. 버터를 곁들인 두 쪽도 따로 판매합니다.',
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
      body: '검은색 구두 3종의 사이즈는 230~290mm입니다. 현장에서 신어 보고 주문하실 수 있습니다.',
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
      body: '챙이 낮은 면 모자를 흰색과 검은색으로 준비합니다. 머리둘레를 재고 끈 길이를 맞춰 드립니다.',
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
      body: '왁스로 코팅한 천으로 만든 작은 어깨 가방입니다. 현장에서 원하는 길이로 끈을 줄여 드립니다.',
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
      body: '두꺼운 양모 담요를 세 가지 색으로 준비합니다. 소파에 앉아 직접 덮어 보실 수 있습니다.',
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
      body: '어두운 방에서 벽돌색 철제 조명의 밝기를 확인할 수 있습니다. 테이블 조명은 두 가지 크기로 판매합니다.',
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
      body: '향이 없는 검은 초입니다. 초의 굵기에 따라 연소 시간이 다릅니다.',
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
      body: '행사장 입구 옆에서 사흘 내내 요일 포스터를 판매합니다. 한 장씩 또는 세 장 묶음으로 구입할 수 있습니다.',
      items: [
        { name: '요일 포스터', price: '15,000원' },
        { name: '세 장 묶음', price: '39,000원' },
      ],
      days: [0, 1, 2],
      photo: square('press'),
    },
  ],
  visit: {
    note: '입장 시간은 30분 단위로 선택합니다. 관람 시간은 30분으로 제한하지 않습니다.',
    maxParty: 4,
    deleteAfter: '2027-05-11',
  },
  guide: {
    photo: wide('bags'),
    rows: [
      { label: '입장', body: '입구에서 입장권 번호를 보여 주세요. 입장 시간보다 10분 늦어도 입장할 수 있습니다.' },
      { label: '결제', body: '브랜드별로 결제해 주세요. 카드와 간편결제를 이용하실 수 있습니다.' },
      { label: '포장', body: '구매한 상품은 벽돌색, 흰색, 검은색 중 원하는 색의 봉투에 담아 드립니다.' },
      { label: '교환', body: '행사 기간에는 구매한 부스에서 교환을 요청해 주세요. 행사 종료 후에는 해당 브랜드에 문의해 주세요.' },
    ],
  },
  place: {
    name: '서울 성동구 ○○로 1층',
    address: '서울특별시 성동구 ○○로 00',
    photos: [wide('front'), wide('table'), wide('door'), wide('peel')],
    tall: photo('front-tall', 1152, 1440),
    guides: [
      { label: '지하철', body: '○○역 0번 출구에서 도보 5분' },
      { label: '주차', body: '주차 공간이 없습니다. 대중교통을 이용해 주세요.' },
      { label: '입구', body: '입구에 턱이 없어 휠체어와 유아차로 들어올 수 있습니다.' },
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
    description: '4월 9~11일 팝업스토어. 요일별로 참여 브랜드와 상품 가격을 확인하고 입장 시간을 선택하세요.',
    image: { url: '/og.png', width: 1200, height: 630 },
  },
  sections: [
    { kind: 'brands', on: true },
    { kind: 'visit', on: true },
    { kind: 'guide', on: true },
    { kind: 'place', on: true },
  ],
}
