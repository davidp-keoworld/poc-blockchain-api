import { RemoteConfig } from '@keo/config';
import { Config } from '@keo/domain';

import { RemoteConfigConfiguration } from './remoteConfigConfigurationFactory';

export class RemoteConfigInitFactory {
  static createConfig(remoteConfig: RemoteConfigConfiguration): Config {
    return new RemoteConfig(remoteConfig.projectId);
  }
}
