import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

import { info } from '../../log';
import type { Configuration } from './types/configuration';

class ConfigurationManager {
  private configurationFile = 'configuration.yaml';

  private messageUseConfiguration = '📢 Using configuration from the {0} ...';
  private messageNoConfiguration =
    '⚠️ No user configuration found, using the default one...';

  getConfiguration(): Configuration {
    const actionConfig = this.readFromAction();
    if (actionConfig) {
      info(this.format(this.messageUseConfiguration, 'action input...'));
      info('🛠️ Configuration:', actionConfig);
      return actionConfig as Configuration;
    }

    const fileConfig = this.loadFromYaml();
    if (fileConfig) {
      info(this.format(this.messageUseConfiguration, this.configurationFile));
      info('🛠️ Configuration:', fileConfig);
      return fileConfig as Configuration;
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
