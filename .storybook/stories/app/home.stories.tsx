import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { slotTimes, type SiteContent } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/home'
import { site } from '../../mocks/api/app-site'
import { visit } from '../../mocks/api/app-visit'

// 스토리는 어느 날 열어도 행사 전이다. 요일은 견본과 같은 금, 토, 일이다.
const dates = ['2099-04-10', '2099-04-11', '2099-04-12', '2099-04-13']
const content: SiteContent = {
  ...sampleData.content,
  days: sampleData.content.days.map((day, index) => ({ ...day, date: dates[index] })),
}
const [first] = content.days
const times = slotTimes(first)
const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
  beforeEach: () => {
    localStorage.clear()
    site.find.mockResolvedValue(content)
    visit.taken.mockResolvedValue([])
  },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Opened: Story = {
  name: '포스터 열기',
  play: async ({ canvasElement }) => {
    const face = (await within(canvasElement).findAllByRole('button', { name: /브랜드·시간 보기/ }))[0]
    await userEvent.click(face)
    await expect(face).toHaveAttribute('aria-expanded', 'true')
  },
}
export const Applied: Story = {
  name: '입장권 받기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const section = within(await canvas.findByRole('region', { name: '방문 신청' }))
    await userEvent.click((await section.findAllByRole('button', { name: new RegExp(`^${times[1]}부터`) }))[0])
    await userEvent.click(await section.findByRole('button', { name: '입장권 받기' }))
    await expect(visit.apply).not.toHaveBeenCalled()
    await userEvent.click(section.getByRole('button', { name: '2명' }))
    await userEvent.type(section.getByRole('textbox', { name: '이름' }), '김손님')
    await userEvent.click(section.getByRole('checkbox'))
    await userEvent.click(section.getByRole('button', { name: '입장권 받기' }))
    await expect(visit.apply).toHaveBeenCalledWith(
      expect.objectContaining({ date: first.date, time: times[1], party: 2, name: '김손님' }),
      null,
    )
    await expect(await section.findByRole('button', { name: '입장 시간 변경' })).toBeVisible()
  },
}
export const Full: Story = {
  name: '자리가 찬 시간',
  beforeEach: () => {
    visit.taken.mockResolvedValue(
      times.slice(0, 4).map((time, index) => ({
        date: first.date,
        time,
        party: index < 2 ? first.capacity : first.capacity - index,
      })),
    )
  },
}
export const Over: Story = {
  name: '행사가 끝남',
  beforeEach: () => {
    site.find.mockResolvedValue({
      ...content,
      days: content.days.map((day, index) => ({ ...day, date: `2020-04-1${index}` })),
    })
  },
}
export const OneDay: Story = {
  name: '하루짜리, 구간을 끄고 순서를 바꿈',
  beforeEach: () => {
    site.find.mockResolvedValue({
      ...content,
      days: content.days.slice(0, 1),
      brands: content.brands.filter((brand) => brand.days.includes(0)),
      sections: content.sections.toReversed().map((item) => ({ ...item, on: item.kind !== 'guide' })),
    })
  },
}
export const FourDays: Story = {
  name: '나흘짜리',
  beforeEach: () => {
    site.find.mockResolvedValue({
      ...content,
      days: dates.map((date, index) => ({ ...content.days[index % content.days.length], date })),
    })
  },
}
