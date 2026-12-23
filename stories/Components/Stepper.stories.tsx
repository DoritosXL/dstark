import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../../src/components/Button';
import { Stepper } from '../../src/components/Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Stepper>;

const TITLES = ['Create a project', 'Add your key', 'Invite your team'];

export const Basic: Story = {
  render: () => {
    const Demo = () => {
      const [done, setDone] = useState(1);
      const [active, setActive] = useState(1);
      const finish = (i: number) => {
        setDone(Math.max(done, i + 1));
        setActive(i + 1 < TITLES.length ? i + 1 : -1);
      };
      return (
        <div style={{ maxWidth: 420 }}>
          <Stepper
            activeIndex={active}
            onSelect={setActive}
            steps={TITLES.map((title, i) => ({
              title,
              isDone: i < done,
              content: (
                <>
                  <p style={{ margin: '0 0 12px' }}>What to do, in a sentence or two.</p>
                  <Button size="sm" onClick={() => finish(i)}>
                    I did this
                  </Button>
                </>
              ),
            }))}
          />
        </div>
      );
    };
    return <Demo />;
  },
};

export const ReadOnly: Story = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Stepper
        activeIndex={1}
        steps={[
          { title: 'Ordered', isDone: true },
          { title: 'On its way', content: 'It should arrive on Friday.' },
          { title: 'Delivered' },
        ]}
      />
    </div>
  ),
};
