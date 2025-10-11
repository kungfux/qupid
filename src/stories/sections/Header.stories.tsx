import type { HeaderSection } from '@/configuration/types/sections/header-section';
import Header from '@/ui/sections/header';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: HeaderSection = {
  logo: {
    href: 'favicon-24x24.png',
    invert_on: 'light',
  },
  title: 'My Website',
  links: {
    home: { text: 'Home', href: '#', tooltip: 'Go to homepage' },
    services: { text: 'Services', href: '#', tooltip: 'View our services' },
    contact: { text: 'Contact', href: '#', tooltip: 'Contact us' },
    about: { text: 'About', href: '#', tooltip: 'Learn more about us' },
  },
};

export const Default: Story = {
  args: {
    ...data,
  },
};

export const Markdown: Story = {
  args: {
    ...data,
    title: 'My **Awesome** Website with _Markdown_ Title',
  },
};

export const ManyLinks: Story = {
  args: {
    ...data,
    links: {
      ...data.links,
      blog: { text: 'Blog', href: '#' },
      careers: { text: 'Careers', href: '#' },
      support: { text: 'Support', href: '#' },
      'privacy-policy': { text: 'Privacy Policy', href: '#' },
    },
  },
};

export const NoTitle: Story = {
  args: {
    ...data,
    title: undefined,
  },
};

export const NoLogo: Story = {
  args: {
    ...data,
    logo: undefined,
  },
};

export const NoLinks: Story = {
  args: {
    ...data,
    links: undefined,
  },
};

export const Empty: Story = {};
