import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Dining from '../../../src/services/app/page/dining'

const meta = {
  id: 'app-dining',
  title: '사용자/식당과 바',
  component: Dining,
  parameters: { nextjs: { navigation: { pathname: '/dining' } } },
} satisfies Meta<typeof Dining>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
