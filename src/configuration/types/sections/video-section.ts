import type { RepeatableSection } from './repeatable-section';

export const VIDEO_SECTION_TYPE = 'video' as const;

export interface VideoItem {
  src: string;
  ratio?: number;
}

export interface VideoSection extends RepeatableSection {
  type?: typeof VIDEO_SECTION_TYPE;
  title?: string;
  subtitle?: string;
  video: VideoItem;
}
