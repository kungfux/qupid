import type { HtmlTagDescriptor } from 'vite';

import type { Site } from './src/configuration/types/site';

export function resolveHref(
  href?: string,
  baseUrl?: string
): string | undefined {
  if (!href) return undefined;

  const isAbsolute = /^(?:[a-z]+:)?\/\//i.test(href);
  const isMailto = /^mailto:/i.test(href);
  const isTel = /^tel:/i.test(href);

  if (isAbsolute || isMailto || isTel) {
    return href;
  }

  return `${baseUrl || ''}/${href}`.replace(/\/\/+/g, '/').replace(':/', '://');
}

export function generateMetaTags(site: Site): HtmlTagDescriptor[] {
  const { base_url, title, favicon_url, seo } = site;
  const { description, canonical_url, author, keywords, image } = seo || {};

  const tags: HtmlTagDescriptor[] = [];
  if (title) {
    tags.push({ tag: 'title', children: title, injectTo: 'head' });
    tags.push({
      tag: 'meta',
      attrs: { property: 'og:title', content: title },
      injectTo: 'head',
    });
  }
  if (description) {
    tags.push({
      tag: 'meta',
      attrs: { name: 'description', content: description },
      injectTo: 'head',
    });
    tags.push({
      tag: 'meta',
      attrs: { property: 'og:description', content: description },
      injectTo: 'head',
    });
  }
  if (favicon_url) {
    tags.push({
      tag: 'link',
      attrs: { rel: 'icon', href: resolveHref(favicon_url, base_url) },
      injectTo: 'head',
    });
  }
  if (canonical_url) {
    tags.push({
      tag: 'link',
      attrs: { rel: 'canonical', href: canonical_url },
      injectTo: 'head',
    });
    tags.push({
      tag: 'meta',
      attrs: { property: 'og:url', content: canonical_url },
      injectTo: 'head',
    });
  }
  if (author) {
    tags.push({
      tag: 'meta',
      attrs: { name: 'author', content: author },
      injectTo: 'head',
    });
  }
  if (keywords && keywords.length > 0) {
    tags.push({
      tag: 'meta',
      attrs: { name: 'keywords', content: keywords.join(', ') },
      injectTo: 'head',
    });
  }
  if (image) {
    tags.push({
      tag: 'meta',
      attrs: { property: 'og:image', content: resolveHref(image, base_url) },
      injectTo: 'head',
    });
  }

  tags.push({
    tag: 'meta',
    attrs: { property: 'og:type', content: 'website' },
    injectTo: 'head',
  });

  return tags;
}
