import {
  VIDEO_TYPE_FILE,
  VIDEO_TYPE_YOUTUBE,
  type VideoSection,
} from '@/configuration/types/sections/video-section';
import { AspectRatio } from '@/ui/components/aspect-ratio';
import { SectionTitle } from '@/ui/components/section-title';

export default function Video({ id, title, subtitle, video }: VideoSection) {
  const { src, type } = video;
  const ratio = video.ratio ?? 16 / 9;

  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center bg-background text-foreground py-4"
    >
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="w-3/4 max-w-5xl mx-auto">
        <AspectRatio ratio={ratio} className="bg-background rounded-lg">
          {type === VIDEO_TYPE_YOUTUBE && (
            <iframe
              className="w-full h-full rounded-lg"
              src={src}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          )}
          {type === VIDEO_TYPE_FILE && (
            <video
              className="w-full h-auto rounded-lg mx-auto"
              controls
            >
              <source src={src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </AspectRatio>
      </div>
    </section>
  );
}
