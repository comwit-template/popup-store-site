import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/admin/page/visits'
import { resetVisits, visit } from '../../mocks/api/admin-visit'

const meta = {
  id: 'admin-visits',
  title: '어드민/방문 신청',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const OneDay: Story = {
  name: '하루만 보기',
  play: async ({ canvasElement }) => {
    const buttons = await within(canvasElement).findAllByRole('radio')
    await userEvent.click(buttons[1])
    await expect(visit.findAll).toHaveBeenLastCalledWith(
      { date: sampleData.content.days[0].date },
      expect.anything(),
    )
  },
}
export const Empty: Story = { name: '신청 없음', beforeEach: () => resetVisits([]) }
