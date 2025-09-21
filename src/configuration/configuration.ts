interface Configuration {
  site: Site;
  sections?: Record<string, Section>;
}

interface Site {
  title: string;
  description?: string;
  faviconUrl?: string;
}

interface Section {
  type: string;
}

interface HeroSection extends Section {
  type: 'hero';
  title: string;
  subtitle: string;
  cta: {
    text: string;
    link: string;
  };
}

export type { Configuration, Site, Section, HeroSection };
