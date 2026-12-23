import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from '../../src/components/Button';
import { Dialog } from '../../src/components/Dialog';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const Basic: Story = {
  render: () => {
    const Demo = () => {
      const [isOpen, setIsOpen] = useState(false);
      const close = () => setIsOpen(false);
      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Clean the board</Button>
          <Dialog
            open={isOpen}
            onClose={close}
            title="Clean the board?"
            footer={
              <>
                <Button variant="danger" onClick={close}>
                  Clean it
                </Button>
                <Button variant="secondary" onClick={close}>
                  Keep it
                </Button>
              </>
            }
          >
            Everything on it will be gone. There is no way back.
          </Dialog>
        </>
      );
    };
    return <Demo />;
  },
};

export const LongContent: Story = {
  render: () => {
    const Demo = () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Read the rules</Button>
          <Dialog open={isOpen} onClose={() => setIsOpen(false)} title="House rules">
            {Array.from({ length: 24 }, (_, i) => (
              <p key={i}>Rule {i + 1}: put the chalk back where you found it.</p>
            ))}
          </Dialog>
        </>
      );
    };
    return <Demo />;
  },
};
