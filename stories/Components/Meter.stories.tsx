import type { Meta, StoryObj } from '@storybook/react';
import { Meter } from '../../src/components/Meter';

const meta: Meta<typeof Meter> = {
  title: 'Components/Meter',
  component: Meter,
  tags: ['autodocs'],
  args: { label: 'Storage used', value: 0.62 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 1, step: 0.01 } } },
};
export default meta;

type Story = StoryObj<typeof Meter>;

export const Default: Story = {};
export const OwnColor: Story = {
  render: (args) => <Meter {...args} style={{ '--meter-color': 'var(--success)' } as React.CSSProperties} />,
};
