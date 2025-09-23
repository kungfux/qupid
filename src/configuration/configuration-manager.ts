import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

import type { Configuration } from './types/configuration';

class ConfigurationManager {
  private configurationFile = 'configuration.yaml';

  private messageUseConfiguration = '📢 Using configuration from the {0} ...';
  private messageNoConfiguration =
    '⚠️ No user configuration found, using the default one...';

  getConfiguration(): Configuration {
    if (this.readFromAction()) {
      console.log(this.format(this.messageUseConfiguration, 'action input...'));
      return this.readFromAction() as Configuration;
    }

    if (this.loadFromYaml()) {
      console.log(
        this.format(this.messageUseConfiguration, this.configurationFile)
      );
      return this.loadFromYaml() as Configuration;
    }

    throw new Error(this.messageNoConfiguration);
  }

  private loadFromYaml(): Configuration | null {
    if (!fs.existsSync(this.configurationFile)) {
      return null;
    }

    const file = fs.readFileSync(this.configurationFile, 'utf8');
    const data = loadYaml(file);
    return data as Configuration;
  }

  private readFromAction(): Configuration | null {
    // TODO: Read from action input
    return null;
  }

  private format(template: string, ...args: string[]): string {
    return template.replace(
      /{(\d+)}/g,
      (_, index) => args[Number(index)] ?? ''
    );
  }
}

export default ConfigurationManager;
