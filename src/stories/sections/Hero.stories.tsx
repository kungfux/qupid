import type { HeroSection } from '@/configuration/types/sections/hero-section';
import Hero from '@/ui/sections/hero';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: HeroSection = {
  id: 'hero',
  title: 'Welcome to My Website',
  subtitle: 'This is a brief description of what my website is about.',
  'primary-button': { text: 'Get Started', href: '#' },
  'secondary-button': { text: 'Learn More', href: '#' },
  image: {
    href: 'hero.webp',
    'invert-on': 'light',
  },
};

export const Default: Story = {
  args: {
    ...data,
  },
};

export const LongTitle: Story = {
  args: {
    ...data,
    title: 'Welcome to My Awesome Website with a Really Long Title',
  },
};

export const MarkdownTitle: Story = {
  args: {
    ...data,
    title: 'My **Awesome** Website with _Markdown_ Title',
  },
};

export const MarkdownSubtitle: Story = {
  args: {
    ...data,
    subtitle:
      'This is a brief description of what my website is about. Here is some **bold text** and some _italic text_.',
  },
};

export const ImageNoInvertOn: Story = {
  args: {
    ...data,
    image: {
      href: data.image?.href,
    },
  },
};

export const ImageInvertOnLight: Story = {
  args: {
    ...data,
    image: {
      href: data.image?.href,
      'invert-on': 'light',
    },
  },
};

export const ImageInvertOnDark: Story = {
  args: {
    ...data,
    image: {
      href: data.image?.href,
      'invert-on': 'dark',
    },
  },
};

export const NoImage: Story = {
  args: {
    ...data,
    image: undefined,
  },
};

export const NoSecondaryButton: Story = {
  args: {
    ...data,
    'secondary-button': undefined,
  },
};
