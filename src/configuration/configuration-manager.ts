import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

import type { Configuration } from './configuration';
import Defaults from './defaults';

class ConfigurationManager {
  getConfiguration(): Configuration {
    if (this.readFromAction()) {
      console.log('📢 Use configuration from the action input...');
      return this.readFromAction() as Configuration;
    }

    if (this.loadFromYaml()) {
      console.log('📢 Use configuration from the configuration.yaml...');
      return this.loadFromYaml() as Configuration;
    }

    console.log('🛠️ No user configuration defined, use the default one...');
    return new Defaults().get;
  }

  private loadFromYaml(): Configuration | null {
    if (!fs.existsSync('configuration.yaml')) {
      return null;
    }

    const file = fs.readFileSync('configuration.yaml', 'utf8');
    const data = loadYaml(file);
    return data as Configuration;
  }

  private readFromAction(): Configuration | null {
    // TODO: Read from action input
    return null;
  }
}

export default ConfigurationManager;
