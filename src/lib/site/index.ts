import { z } from 'zod'
import { slotTimes } from './slots'

export { siteCopy } from './copy'
export * from './day'
export * from './slots'

/** 행사 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const phone = z.union([
  z.literal(''),
  z.string().regex(/^[0-9-]{8,20}$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
])
const email = z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')])
const date = z.iso.date('날짜를 골라 주세요.')
const time = z.string().regex(/^([01]\d|2[0-3]):[03]0$/, '시간은 30분 단위로 골라 주세요.')

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})

export const sectionKinds = ['brands', 'visit', 'guide', 'place'] as const
export type SectionKind = (typeof sectionKinds)[number]

export const DAY_LIMIT = 4

const daySchema = z
  .object({
    date,
    /** 그날의 주제. 예: 식탁에 놓는 것 */
    title: line(20),
    open: time,
    close: time,
    /** 30분마다 들어올 수 있는 인원. */
    capacity: z.number().int().min(1, '한 명 이상으로 정해 주세요.').max(500),
    /** 신청을 받지 않는 칸. 예: 정리하는 시간 */
    closed: z.array(time).max(48),
    /** 요일 글자 앞에 놓는 물건. 배경이 없는 세로 사진. */
    photo: photoSchema,
    photoLabel: line(40),
  })
  .refine((day) => slotTimes(day).length > 0, '닫는 시간이 여는 시간보다 늦어야 해요.')
export type EventDay = z.infer<typeof daySchema>

const brandSchema = z.object({
  name: line(24),
  /** 파는 것 한마디. 예: 그릇 */
  kind: line(16),
  body: line(160),
  items: z.array(z.object({ name: line(30), price: optional(16) })).max(6),
  /** 나오는 날의 차례(0부터). */
  days: z.array(z.number().int().min(0).max(DAY_LIMIT - 1)).min(1, '나오는 날을 골라 주세요.'),
  /** 정사각형 사진. */
  photo: photoSchema,
})
export type Brand = z.infer<typeof brandSchema>

export const siteContentSchema = z.object({
  event: z.object({ name: line(24), intro: line(80) }),
  days: z
    .array(daySchema)
    .min(1)
    .max(DAY_LIMIT)
    .refine(
      (days) => days.every((day, index) => index === 0 || days[index - 1].date < day.date),
      '날짜를 앞에서부터 순서대로 골라 주세요.',
    ),
  brands: z.array(brandSchema).min(1).max(40),
  visit: z.object({
    note: optional(120),
    /** 한 번에 신청할 수 있는 인원. */
    maxParty: z.number().int().min(1).max(10),
    /** 이날이 지나면 신청한 사람의 정보를 모두 지운다. */
    deleteAfter: date,
  }),
  guide: z.object({
    photo: photoSchema.nullable(),
    rows: z.array(z.object({ label: line(12), body: line(160) })).max(8),
  }),
  place: z.object({
    name: line(30),
    address: line(100),
    photos: z.array(photoSchema).max(6),
    /** 휴대폰에서 맨 앞에 크게 나오는 세로 사진. 비우면 첫 사진을 쓴다. */
    tall: photoSchema.nullable(),
    guides: z.array(z.object({ label: line(12), body: line(160) })).max(6),
  }),
  contact: z.object({ phone, email, instagram: optional(40), host: optional(60) }),
  /** 메신저에 보낼 때 나오는 제목, 설명, 사진(1200×630). */
  share: z.object({ title: line(40), description: line(80), image: photoSchema }),
  /** 보이는 순서. 끈 구간은 나오지 않는다. */
  sections: z
    .array(z.object({ kind: z.enum(sectionKinds), on: z.boolean() }))
    .length(sectionKinds.length)
    .refine((list) => new Set(list.map(({ kind }) => kind)).size === list.length, '구간이 겹쳐요.'),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const isOn = (content: SiteContent, kind: SectionKind) =>
  content.sections.some((section) => section.kind === kind && section.on)

/** 그날 나오는 브랜드. 하루만 나오는 곳을 앞에 둔다. */
export const brandsOn = (content: SiteContent, day: number) =>
  content.brands
    .filter((brand) => brand.days.includes(day))
    .toSorted((a, b) => a.days.length - b.days.length)

export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 방문 신청. 인원 한도와 남은 자리는 서버가 내용과 DB를 보고 다시 확인한다. */
export const visitSchema = z.object({
  date,
  time: z.string('시간을 골라 주세요.').regex(/^\d{2}:\d{2}$/, '시간을 골라 주세요.'),
  party: z.number('방문 인원을 선택해 주세요.').int().min(1, '방문 인원을 선택해 주세요.').max(10),
  name: z.string().trim().min(1, '이름을 적어 주세요.').max(20, '이름은 20자까지 입력할 수 있습니다.'),
  agreed: z.literal(true, '개인정보 수집에 동의해 주세요.'),
})
export type VisitInput = z.infer<typeof visitSchema>
/** 입장권에 나오는 내용. */
export type VisitView = Omit<VisitInput, 'agreed'> & {
  /** 입구에서 부르는 번호. 예: A7K2M */
  code: string
}

/** 다시 여는 열쇠. 신청한 사람만 갖고 있다. */
export const visitToken = z.string().regex(/^[A-Za-z0-9_-]{32,64}$/)
