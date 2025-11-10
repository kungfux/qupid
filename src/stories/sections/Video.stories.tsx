import type { VideoSection } from '@/configuration/types/sections/video-section';
import Video from '@/ui/sections/video';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Sections/Video',
  component: Video,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Video>;

export default meta;
type Story = StoryObj<typeof meta>;

const data: VideoSection = {
  id: 'video',
  title: 'Video File',
  subtitle: 'Local video file playback.',
  video: {
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'file',
  },
};

export const Default: Story = {
  args: {
    ...data,
  },
};

export const YouTubeVideo: Story = {
  args: {
    id: 'video-youtube',
    title: 'YouTube Video',
    subtitle: 'YouTube video playback.',
    video: {
      src: 'https://www.youtube.com/embed/xz5jZ1zwFC4',
      type: 'youtube',
    },
  },
};

export const CustomRatio: Story = {
  args: {
    id: 'video-custom-ratio',
    title: 'Custom Ratio Video',
    subtitle: 'Video with custom aspect ratio of 4:3.',
    video: {
      src: 'https://www.w3schools.com/html/mov_bbb.mp4',
      type: 'file',
      ratio: 4 / 3,
    },
  },
};
