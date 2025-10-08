import type { StepsSection } from '@/configuration/types/sections/steps-section';
import Steps from '@/ui/sections/steps';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Steps',
  component: Steps,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: StepsSection = {
  id: 'steps',
  title: 'How It Works',
  subtitle: 'Follow these simple steps to get started.',
  steps: [
    {
      title: 'Step One',
      description: 'Description for step one.',
    },
    {
      title: 'Step Two',
      description: 'Description for step two.',
    },
    {
      title: 'Step Three',
      description: 'Description for step three.',
    },
  ],
};

export const Default: Story = {
  args: {
    ...data,
  },
};

export const Markdown: Story = {
  args: {
    ...data,
    title: '**How It Works** with _Markdown_',
    subtitle: 'Follow these simple steps to get started with _markdown_.',
    steps: [
      {
        title: 'Step **One**',
        description: 'Description for **step one** with _markdown_.',
      },
      {
        title: 'Step _Two_',
        description: 'Description for **step two** with _markdown_.',
      },
      {
        title: 'Step ~~Three~~',
        description: 'Description for **step three** with _markdown_.',
      },
    ],
  },
};

export const TwoSteps: Story = {
  args: {
    ...data,
    steps: data.steps.slice(0, 2),
  },
};

export const ManySteps: Story = {
  args: {
    ...data,
    steps: Array.from({ length: 10 }, (_, i) => ({
      title: `Step ${i + 1}`,
      description: `Description for step ${i + 1}.`,
    })),
  },
};
