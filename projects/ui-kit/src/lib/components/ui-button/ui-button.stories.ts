import type { Meta, StoryObj } from '@storybook/angular';
import { UiButtonComponent } from './ui-button.component';

const meta: Meta<UiButtonComponent> = {
    title: 'Components/UiButton',
    component: UiButtonComponent,
    // important bit:
    render: (args) => ({ props: args }),
    argTypes: {
        pressed: { action: 'pressed' }, // output as action
    },
};
export default meta;
type Story = StoryObj<UiButtonComponent>;

export const Filled: Story = { args: { variant: 'filled', size: 'md', children: 'Primary' } as any };
export const Outlined: Story = { args: { variant: 'outlined', size: 'lg', children: 'Outlined' } as any };
export const Text: Story = { args: { variant: 'text', size: 'sm', children: 'Text' } as any };
