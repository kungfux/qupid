import type { TerminalSection } from '@/configuration/types/sections/terminal-section';
import { Terminal } from '@/ui/sections/terminal';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Terminal',
  component: Terminal,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Terminal>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: TerminalSection = {
  id: 'terminal',
  title: 'Demo',
  subtitle: 'Run the development server with `npm`.',
  window: {
    title: 'kungfux@linux:~/qupid',
    code: `
\`\`\`bash
$ npm run dev
> qupid@1.0.0 dev
> vite

  VITE v7.1.9  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
\`\`\`
`,
    prompt: true,
  },
};

export const Default: Story = {
  args: {
    ...data,
  },
};

export const SourceCode: Story = {
  args: {
    id: data.id,
    title: 'Configuration Example',
    subtitle: 'Example of YAML configuration.',
    window: {
      title: 'configuration.yml',
      code: `\`\`\`yaml
site:
  title: Qupid - Effortless Landing Page Builder
  favicon_url: /favicon.ico
  seo:
    description: |
      Effortlessly build landing page for your product
      with declarative configuration and customizable sections.
    author: Alexander Fuks
    canonical_url: https://kungfux.github.io/qupid/
    image: https://kungfux.github.io/qupid/og-image.png
    keywords:
      - qupid
      - landing page generator
      - landing page builder
      - static site generator
      - static site builder
      - product website
      - github action
      - template repository
  analytics:
    google: G-T00VZN91GS

sections:
  header:
    type: header
    logo:
      href: /favicon-24x24.png
      fa:
      invert_on: light
    title: Qupid
    links:
      home:
        text: Home
        href: '#hero'
      features:
        text: Features
        href: '#features'
      get_started:
        text: Get Started
        href: '#get_started'
      integrations:
        text: Integrations
        href: '#integrations'
      faq:
        text: FAQ
        href: '#faq'

  hero:
    type: hero
    title: Build Landing Pages with Qupid
    subtitle: |
      Effortlessly build landing page for your product
      with declarative configuration and customizable sections.
    image:
      href: /hero.webp
      invert_on: dark
    primary_button:
      text: Get Started
      href: https://github.com/kungfux/qupid?tab=readme-ov-file#-how-to-use
    secondary_button:
      text: Learn More
      href: https://github.com/kungfux/qupid?tab=readme-ov-file#qupid

  footer:
    type: footer
    logo:
      href: /favicon-24x24.png
      fa:
      invert_on: light
    title: Qupid
    description: Effortlessly build landing page for your product.
    copyright: © {year} Qupid. All rights reserved.
    links:
      github:
        icon: fab fa-github
        href: https://github.com/kungfux/qupid
        tooltip: Star on GitHub
      linkedin:
        icon: fab fa-linkedin
        href: https://www.linkedin.com/in/kungfux/
        tooltip: Connect on LinkedIn
      website:
        icon: fas fa-globe
        href: https://kungfux.github.io
        tooltip: Visit My Blog
\`\`\``,
      prompt: false,
    },
  },
};
