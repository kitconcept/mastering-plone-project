import type { ConfigType } from '@plone/registry';
import installSettings from './config/settings';

function applyConfig(config: ConfigType) {
  installSettings(config);
  // Exercise 5: installBlocks(config) from './config/blocks'

  return config;
}

export default applyConfig;
