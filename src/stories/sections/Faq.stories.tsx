import type { FaqSection } from '@/configuration/types/sections/faq-section';
import Faq from '@/ui/sections/faq';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Faq',
  component: Faq,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Faq>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: FaqSection = {
  id: 'steps',
  title: 'Frequently Asked Questions',
  subtitle: 'Find answers to common questions below.',
  items: [
    {
      question: 'What is the purpose of this FAQ section?',
      answer:
        'This section provides answers to common questions about our services.',
    },
    {
      question: 'How can I contact support?',
      answer: 'You can contact support via email or our support hotline.',
    },
    {
      question: 'What are your operating hours?',
      answer: 'Our operating hours are Monday to Friday, 9 AM to 5 PM.',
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
    title: 'Markdown FAQ',
    subtitle:
      'This FAQ section demonstrates **Markdown** support in both questions and answers.',
    items: [
      {
        question: 'What is **Markdown**?',
        answer:
          'Markdown is a lightweight markup language that you can use to add formatting elements to plaintext text documents. For example, you can create **bold text**, *italic text*, and [links](https://www.markdownguide.org).',
      },
      {
        question: 'How do I create a list in _Markdown_?',
        answer:
          'You can create an unordered list using dashes (-), asterisks (*), or plus signs (+). For example:\n\n- Item 1\n- Item 2\n- Item 3\n\nFor an ordered list, use numbers followed by periods:\n\n1. First item\n2. Second item\n3. Third item',
      },
      {
        question: 'Can I include code snippets in ~Markdown~?',
        answer:
          'Yes, you can include inline code by wrapping it with backticks (`). For blocks of code, use triple backticks (```) before and after the code block. For example:\n\n```\nfunction helloWorld() {\n  console.log("Hello, world!");\n}\n```',
      },
    ],
  },
};
