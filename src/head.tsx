import type { JSX } from 'react';

import type { Site } from './configuration/types/site';
import { resolveHref } from './href';

export function Head({ title, favicon_url, seo }: Site): JSX.Element {
  const { description, canonical_url, author, keywords, image } = seo || {};

  return (
    <>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {favicon_url && <link rel="icon" href={resolveHref(favicon_url)} />}
      {canonical_url && <link rel="canonical" href={canonical_url} />}
      {author && <meta name="author" content={author} />}
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}

      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={resolveHref(image)} />}
      {canonical_url && <meta property="og:url" content={canonical_url} />}
      <meta property="og:type" content="website" />
    </>
  );
}
