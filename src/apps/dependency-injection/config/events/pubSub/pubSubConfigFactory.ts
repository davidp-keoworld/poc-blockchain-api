import { Config } from '@keo/domain';

export type PubSubConfig = {
  topic: string;
  subscription: string;
};

export class PubSubConfigFactory {
  static createConfig(config: Config): PubSubConfig {
    return {
      topic: config.get<string>('PUBSUB_TOPIC_NAME') ?? '',
      subscription: config.get<string>('PUBSUB_SUBSCRIPTION_NAME') ?? ''
    };
  }
}
