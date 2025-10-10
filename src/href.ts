// @ts-expect-error injected at build time
const baseUrl = (__APP_CONFIG__ as Configuration).site?.['base-url'] || '';

export function resolveHref(href: string | undefined): string | undefined {
  if (!href) return undefined;

  const isAbsolute = /^(?:[a-z]+:)?\/\//i.test(href);
  const isMailto = /^mailto:/i.test(href);
  const isTel = /^tel:/i.test(href);

  if (isAbsolute || isMailto || isTel) {
    return href;
  }

  return `${baseUrl}/${href}`.replace(/\/\/+/g, '/').replace(':/', '://');
}
