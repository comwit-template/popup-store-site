import { fn } from 'storybook/test'
import type { VisitAPI } from '../../../src/services/app/api/visit'

export const visit = {
  taken: fn<VisitAPI['taken']>(async () => []),
  apply: fn<VisitAPI['apply']>(async ({ agreed: _agreed, ...input }) => ({
    token: 'story'.padEnd(32, '-'),
    visit: { ...input, code: 'A7K2M' },
  })),
  find: fn<VisitAPI['find']>(async () => null),
  cancel: fn<VisitAPI['cancel']>(async () => {}),
} satisfies VisitAPI
