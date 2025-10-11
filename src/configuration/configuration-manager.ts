import fs from 'fs';
import { load as loadYaml } from 'js-yaml';

import { info } from '../../log';
import { getQupidVariables } from './environment';
import type { Configuration } from './types/configuration';

class ConfigurationManager {
  private configurationFile = 'configuration.yaml';

  private messageUseConfiguration = '📢 Using configuration from the {0} ...';
  private messageNoConfiguration =
    '⚠️ No user configuration found, using the default one...';

  getConfiguration(): Configuration {
    const configuration = this.loadFromYaml();

    if (configuration) {
      info(this.format(this.messageUseConfiguration, this.configurationFile));

      this.applyEnvironmentOverrides(configuration);
      info('🛠️ Configuration:', JSON.stringify(configuration, null, 2));

      return configuration as Configuration;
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

  private applyEnvironmentOverrides(
    configuration: Configuration
  ): Configuration {
    const envVars = getQupidVariables();

    if (envVars.QUPID_BASE_URL) {
      configuration.site = configuration.site || {};
      configuration.site.base_url = envVars.QUPID_BASE_URL;
    }

    return configuration;
  }

  private format(template: string, ...args: string[]): string {
    return template.replace(
      /{(\d+)}/g,
      (_, index) => args[Number(index)] ?? ''
    );
  }
}

export default ConfigurationManager;
