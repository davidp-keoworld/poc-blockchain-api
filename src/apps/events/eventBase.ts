import { DbTransaction, DomainError, DomainEvent, ISOLATION_LEVELS, Logger, Monitoring, Result } from '@keo/domain';

import container from '../dependency-injection';

export abstract class EventBase {
  protected isolationLevel: ISOLATION_LEVELS = ISOLATION_LEVELS.READ_COMMITTED;
  protected asOnlyDbTransaction: boolean = false;
  private readonly logger = container.get<Logger>('shared.Logger');
  private readonly monitoring = container.get<Monitoring>('shared.Monitoring');
  private readonly dbTransaction = container.get<DbTransaction>('shared.DbTransaction');

  abstract on(req: unknown): Promise<Result<unknown>>;

  async run(req: DomainEvent): Promise<void> {
    this.monitoring.startTransaction(req.eventName, 'domainEvent');
    this.logger.info(`${req.eventName} ${req.eventId} "Start Event"`);
    let result = new Result<unknown>();
    try {
      if (this.asOnlyDbTransaction) {
        result = await this.dbTransaction.transaction<Result<unknown>>(async () => {
          return await this.on(req);
        }, this.isolationLevel);
      } else {
        result = await this.on(req);
      }
      this.logger.info(`Event ${req.eventName} ${req.eventId} result:`, { result });
    } catch (ex: unknown) {
      if (ex instanceof DomainError) {
        result.setStatusCode(400);
        this.logger.info('DomainError:');
        this.logger.info(ex.message);
        result.addMessage(ex.message);
      } else {
        result.setStatusCode(500);
        this.monitoring.error(new Error('Internal server error'));
        this.logger.info('Internal server error');
        this.logger.error(`${req.eventName} ${req.eventId} "Body:" ${JSON.stringify(req)}`);
        result.addMessage('Internal server error');
      }
      throw ex;
    } finally {
      this.logger.info(`${req.eventName} ${req.eventId} "End request"`);
      this.monitoring.endTransaction(`${req.eventName}.${req.eventId} result: ${JSON.stringify(result)}`);
    }
  }
}
