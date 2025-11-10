import type { RepeatableSection } from './repeatable-section';

export const VIDEO_SECTION_TYPE = 'video' as const;

export const VIDEO_TYPE_FILE = 'file' as const;
export const VIDEO_TYPE_YOUTUBE = 'youtube' as const;
export type VideoType = typeof VIDEO_TYPE_FILE | typeof VIDEO_TYPE_YOUTUBE;

export interface VideoItem {
  src: string;
  type: VideoType;
  ratio?: number;
}

export interface VideoSection extends RepeatableSection {
  type?: typeof VIDEO_SECTION_TYPE;
  title?: string;
  subtitle?: string;
  video: VideoItem;
}
