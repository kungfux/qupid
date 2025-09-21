import './App.css';
import type { HeroSection } from './configuration/configuration';
import { useAppConfig } from './hooks/useAppConfig';
import Hero from './sections/Hero';

function App() {
  const config = useAppConfig();

  return (
    <>
      {config?.sections &&
        Object.entries(config.sections).map(([key, section]) => {

          if (key === 'hero') {
            const heroSection = section as HeroSection;
            return <Hero key={key} title={heroSection.title} />;
          }

          return null;
        })}
    </>
  );
}

export default App;
