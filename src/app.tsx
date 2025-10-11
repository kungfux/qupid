import { ThemeProvider } from '@/theme-provider';

import { Analytics } from './analytics';
import './app.css';
import type { Configuration } from './configuration/types/configuration';
import {
  FOOTER_SECTION_TYPE,
  type FooterSection,
} from './configuration/types/sections/footer-section';
import {
  HEADER_SECTION_TYPE,
  type HeaderSection,
} from './configuration/types/sections/header-section';
import { Head } from './head';
import Sections from './sections';
import Footer from './ui/sections/footer';
import Header from './ui/sections/header';

// @ts-expect-error injected at build time
const configuration = __APP_CONFIG__ as Configuration;

const header = Object.values(configuration?.sections || {}).find(
  (section) => section.type === HEADER_SECTION_TYPE
) as HeaderSection;
const footer = Object.values(configuration?.sections || {}).find(
  (section) => section.type === FOOTER_SECTION_TYPE
) as FooterSection;

function App() {
  return (
    <>
      <Head {...configuration?.site} />
      <Analytics {...configuration?.site?.analytics} />

      <ThemeProvider defaultTheme="dark" storageKey="theme">
        {header && (
          <Header
            key={HEADER_SECTION_TYPE}
            logo={header.logo}
            title={header.title}
            links={header.links}
          />
        )}

        {configuration?.sections && (
          <main className="flex flex-col gap-32 py-8 md:py-16 lg:py-18 px-6 md:px-12 lg:px-32">
            <Sections sections={configuration.sections} />
          </main>
        )}

        {footer && (
          <Footer
            key={FOOTER_SECTION_TYPE}
            logo={footer.logo}
            title={footer.title}
            description={footer.description}
            copyright={footer.copyright}
            links={footer.links}
          />
        )}
      </ThemeProvider>
    </>
  );
}

export default App;
