import type { Meta, StoryObj } from '@stencil/storybook-plugin';
import { MyComponent } from '../src/components/my-component/my-component';

const meta = {
  title: 'Native/MyComponent',
  component: MyComponent,
  parameters: { layout: 'centered' },
  args: {
    first: 'John',
    middle: '',
    last: 'Doe',
    aria: { 'aria-label': 'Some label' },
  },
} satisfies Meta<MyComponent>;

export default meta;

type Story = StoryObj<MyComponent>;

// The plugin renders the component from its class, no lit template needed
export const Default: Story = {};

export const WithMiddleName: Story = {
  args: { middle: 'William' },
};
