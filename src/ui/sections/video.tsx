import { type VideoSection } from '@/configuration/types/sections/video-section';
import { AspectRatio } from '@/ui/components/aspect-ratio';
import { Section } from '@/ui/components/section';

function getYouTubeEmbedUrl(src: string): string | null {
  try {
    const url = new URL(src, location.href);
    const hostname = url.hostname.toLowerCase();

    if (hostname === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '');
      if (!id) return null;
      const params = url.searchParams.toString();
      return `https://www.youtube.com/embed/${id}${params ? `?${params}` : ''}`;
    }

    if (hostname.endsWith('youtube.com')) {
      if (url.pathname === '/watch') {
        const v = url.searchParams.get('v');
        if (!v) return null;
        const params = new URLSearchParams(url.searchParams);
        params.delete('v');
        const paramStr = params.toString();
        return `https://www.youtube.com/embed/${v}${paramStr ? `?${paramStr}` : ''}`;
      }

      if (url.pathname.startsWith('/embed/')) {
        url.protocol = 'https:';
        url.hostname = 'www.youtube.com';
        return url.toString();
      }
    }
  } catch {
    // unexpected absolute URL — fallthrough to string checks below
  }

  if (src.includes('youtube.com') || src.includes('youtu.be')) {
    if (src.includes('/embed/')) return src;
    const match = src.match(/[?&]v=([^&]+)/);
    if (match?.[1]) return `https://www.youtube.com/embed/${match[1]}`;
    const short = src.match(/youtu\.be\/(.+)$/);
    if (short?.[1]) return `https://www.youtube.com/embed/${short[1]}`;
  }

  return null;
}

const EXTENSION_MIME: Record<string, string> = {
  mp4: 'video/mp4',
  webm: 'video/webm',
  ogv: 'video/ogg',
  ogg: 'video/ogg',
  mov: 'video/quicktime',
};

export default function Video({ id, title, subtitle, video }: VideoSection) {
  const { src } = video;
  const ratio = video.ratio ?? 16 / 9;

  const embedUrl = getYouTubeEmbedUrl(src);
  const isYoutube = Boolean(embedUrl);

  let fileMime: string | undefined;
  if (!isYoutube) {
    const ext = src.split('?')[0].split('.').pop()?.toLowerCase();
    fileMime = ext ? EXTENSION_MIME[ext] : undefined;
  }

  const iframeTitle = title ? `${title} — video` : 'Video player';

  return (
    <Section id={id} title={title} subtitle={subtitle}>
      <div className="w-3/4 max-w-5xl mx-auto">
        <AspectRatio ratio={ratio} className="bg-background rounded-lg">
          {isYoutube && embedUrl && (
            <iframe
              className="w-full h-full rounded-lg"
              src={embedUrl}
              title={iframeTitle}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}

          {!isYoutube && (
            <video
              className="w-full h-auto rounded-lg mx-auto"
              controls
              playsInline
            >
              <source src={src} {...(fileMime ? { type: fileMime } : {})} />
              Your browser does not support the video tag.
            </video>
          )}
        </AspectRatio>
      </div>
    </Section>
  );
}
