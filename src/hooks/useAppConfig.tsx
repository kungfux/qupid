import { useEffect, useState } from 'react';

import type { Configuration } from '../configuration/configuration';

export function useAppConfig(): Configuration | null {
  const [config, setConfig] = useState<Configuration | null>(null);

  useEffect(() => {
    fetch('/configuration.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load configuration');
        return res.json();
      })
      .then((data) => setConfig(data))
      .catch((err) => {
        console.error('Error loading app config:', err);
        setConfig(null);
      });
  }, []);

  return config;
}
