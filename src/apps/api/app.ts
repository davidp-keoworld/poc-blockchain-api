import { EventBus, Nullable } from '@keo/domain';
import { DomainEventSubscribers } from '@keo/events';
import * as http from 'http';

import container from '../dependency-injection';
import { Server } from './server';

export class App {
  server?: Server;

  async start(): Promise<void> {
    //await this.loadConfig();
    const port = process.env.PORT ?? '5001';
    this.server = new Server(port);

    this.configureEventBus();

    return this.server.listen();
  }

  get httpServer(): Nullable<http.Server> {
    return this.server?.getHTTPServer();
  }

  async stop(): Promise<void> {
    return this.server?.stop();
  }

  private configureEventBus() {
    const eventBus = container.get<EventBus>('shared.domain.EventBus');
    eventBus.addSubscribers(DomainEventSubscribers.from(container));
  }

  // private async loadConfig() {
  //   // const configManager = container.get<Config>('shared.Config');
  //   // await configManager.load();
  // }
}
