import { Logger } from '@keo/domain';
import { PubSubConfigurer, PubSubEventBus } from '@keo/events';

export class PubSubEventBusFactory {
  static create(pubSubConfigurer: PubSubConfigurer, logger: Logger): PubSubEventBus {
    return new PubSubEventBus(pubSubConfigurer, logger);
  }
}
