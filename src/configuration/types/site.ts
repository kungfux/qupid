export interface Site {
  url?: string;
  base_url?: string;
  title?: string;
  favicon_url?: string;
  seo?: SEO;
  analytics?: Analytics;
}

export interface SEO {
  description?: string;
  author?: string;
  canonical_url?: string;
  image?: string;
  keywords?: string[];
}

export interface Analytics {
  cloudflare?: string;
  fathom?: string;
  goatcounter?: string;
  google?: string;
  matomo?: string;
  umami?: string;
}
