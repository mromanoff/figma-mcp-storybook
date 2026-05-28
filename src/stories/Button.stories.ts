import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn, userEvent, within, expect } from 'storybook/test';

import { Button } from './Button';

const meta = {
  title: 'Design/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Submit',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Submit',
  },
};

export const PrimaryHover: Story = {
  args: {
    variant: 'primary',
    label: 'Submit',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Submit' });
    await userEvent.hover(button);
  },
};

export const SecondaryHover: Story = {
  args: {
    variant: 'secondary',
    label: 'Submit',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Submit' });
    await userEvent.hover(button);
  },
};

export const ClickCallback: Story = {
  args: {
    variant: 'primary',
    label: 'Submit',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Submit' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
