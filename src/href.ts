import { resolveHref as originalResolveHref } from '../head';

// @ts-expect-error injected at build time
const baseUrl = (__APP_CONFIG__ as Configuration).site?.base_url || '';

export function resolveHref(href: string | undefined): string | undefined {
  return originalResolveHref(href, baseUrl);
}
