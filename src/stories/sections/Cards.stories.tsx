import type { CardsSection } from '@/configuration/types/sections/cards-section';
import Cards from '@/ui/sections/cards';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Cards',
  component: Cards,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Cards>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: CardsSection = {
  id: 'cards',
  title: 'Our Features',
  subtitle: 'Explore the amazing features we offer.',
  cards: [
    {
      title: 'Feature One',
      description: 'Description for feature one.',
      icon: 'fa fa-star',
    },
    {
      title: 'Feature Two',
      description: 'Description for feature two.',
      icon: 'fa fa-heart',
    },
    {
      title: 'Feature Three',
      description: 'Description for feature three.',
      icon: 'fa fa-cog',
    },
    {
      title: 'Feature Four',
      description: 'Description for feature four.',
      icon: 'fa fa-lightbulb',
    },
    {
      title: 'Feature Five',
      description: 'Description for feature five.',
      icon: 'fa fa-magic',
    },
    {
      title: 'Feature Six',
      description: 'Description for feature six.',
      icon: 'fa fa-rocket',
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
    title: 'Our **Amazing** Features That You Will _Absolutely_ Love',
    subtitle: 'Explore the **amazing** features we offer.',
    cards: [
      {
        title: '_Feature_ **One**',
        description:
          'Description for **feature one** with _markdown_ and [link](#).',
        icon: 'fa fa-star',
      },
    ],
  },
};

export const FourCards: Story = {
  args: {
    ...data,
    cards: data.cards?.slice(0, 4),
  },
};

export const NoTitle: Story = {
  args: {
    ...data,
    title: undefined,
  },
};

export const NoSubtitle: Story = {
  args: {
    ...data,
    subtitle: undefined,
  },
};

export const NoTitleNoSubtitle: Story = {
  args: {
    ...data,
    title: undefined,
    subtitle: undefined,
  },
};

export const NoCards: Story = {
  args: {
    ...data,
    cards: [],
  },
};
