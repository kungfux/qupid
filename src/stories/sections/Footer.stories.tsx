import type { FooterSection } from '@/configuration/types/sections/footer-section';
import Footer from '@/ui/sections/footer';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: FooterSection = {
  logo: {
    href: 'favicon-24x24.png',
    invert_on: 'light',
  },
  title: 'My Website',
  description: 'This is my awesome website footer description.',
  copyright: '© 2025 My Website. All rights reserved.',
  links: {
    home: { text: 'Home', href: '#', tooltip: 'Go to Home' },
    services: { text: 'Services', href: '#', tooltip: 'View our Services' },
    contact: { text: 'Contact', href: '#', tooltip: 'Contact Us' },
    about: { text: 'About', href: '#', tooltip: 'Learn more About Us' },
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
    description:
      'This is my awesome website footer description. Here is some **bold text** and some _italic text_.',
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
    },
  },
};

export const IconLinks: Story = {
  args: {
    ...data,
    links: {
      twitter: { icon: 'fab fa-twitter', href: 'https://twitter.com' },
      facebook: { icon: 'fab fa-facebook', href: 'https://facebook.com' },
      instagram: { icon: 'fab fa-instagram', href: 'https://instagram.com' },
      linkedin: { icon: 'fab fa-linkedin', href: 'https://linkedin.com' },
      github: { icon: 'fab fa-github', href: 'https://github.com' },
      youtube: { icon: 'fab fa-youtube', href: 'https://youtube.com' },
      pinterest: { icon: 'fab fa-pinterest', href: 'https://pinterest.com' },
      reddit: { icon: 'fab fa-reddit', href: 'https://reddit.com' },
      tumblr: { icon: 'fab fa-tumblr', href: 'https://tumblr.com' },
      snapchat: { icon: 'fab fa-snapchat', href: 'https://snapchat.com' },
    },
  },
};

export const YearInCopyright: Story = {
  args: {
    ...data,
    copyright: '© {year} My Website. All rights reserved.',
  },
};

export const NoLogo: Story = {
  args: {
    ...data,
    logo: undefined,
  },
};

export const NoTitle: Story = {
  args: {
    ...data,
    title: undefined,
  },
};

export const NoDescription: Story = {
  args: {
    ...data,
    description: undefined,
  },
};

export const NoLinks: Story = {
  args: {
    ...data,
    links: undefined,
  },
};

export const NoCopyright: Story = {
  args: {
    ...data,
    copyright: undefined,
  },
};
