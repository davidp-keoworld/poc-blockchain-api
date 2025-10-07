import { DbTransaction, DomainError, ISOLATION_LEVELS, Logger, Monitoring, Result } from '@keo/domain';
import { Request, Response } from 'express';

import container from '../dependency-injection';

export abstract class Controller<T> {
  protected isolationLevel: ISOLATION_LEVELS = ISOLATION_LEVELS.READ_COMMITTED;
  protected asOnlyDbTransaction: boolean = false;
  private readonly logger = container.get<Logger>('shared.Logger');
  private readonly monitoring = container.get<Monitoring>('shared.Monitoring');
  private readonly dbTransaction = container.get<DbTransaction>('shared.DbTransaction');

  abstract handle(req: Request, res: Response): Promise<Result<T>> | Result<T>;

  async run(req: Request, res: Response): Promise<void> {
    this.logger.info(`${req.originalUrl} ${req.method} "Start request"`);
    try {
      let data = null;
      if (this.asOnlyDbTransaction) {
        data = await this.dbTransaction.transaction<Result<T>>(async () => {
          return await this.handle(req, res);
        }, this.isolationLevel);
      } else {
        data = await this.handle(req, res);
      }
      const httpStatus = this.GetCodeFromVerb(req.method);
      if (!data.statuscode) {
        data.setStatusCode(httpStatus);
      }
      res.status(httpStatus).json(data);
    } catch (ex: unknown) {
      const result = new Result<null>();
      if (ex instanceof DomainError) {
        result.setStatusCode(400);
        result.addMessage(ex.message);
        res.status(400).json(result);
      } else {
        result.setStatusCode(500);
        if (ex instanceof Error) {
          this.monitoring.error(ex);
          result.addMessage('Internal server error');
          this.logger.info(ex.message, {
            error: ex,
            method: req.method,
            query: req.query,
            params: req.params,
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            body: req.body
          });
        }
        res.status(500).json(result);
      }
    }
    this.logger.info(`${req.originalUrl} ${req.method} "End request"`);
  }

  private GetCodeFromVerb(verb: string) {
    switch (verb) {
      case 'POST':
        return 201;
      case 'PUT':
        return 200;
      case 'DEL':
        return 202;
      case 'DELETE':
        return 202;
      case 'GET':
        return 200;
      default:
        return 200;
    }
  }
}
