export interface Site {
  base_url?: string;
  title?: string;
  favicon_url?: string;
  seo?: SEO;
}

export interface SEO {
  description?: string;
  author?: string;
  canonical_url?: string;
  image?: string;
  keywords?: string[];
}
