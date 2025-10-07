import { Result } from '@keo/domain';
import { NextFunction, Request, Response, Router } from 'express';
import { ValidationError, validationResult } from 'express-validator';
import glob from 'glob';
import httpStatus from 'http-status';

import { registerStatus } from './status.route';

export function registerRoutes(router: Router): void {
  const routes = glob.sync(`${__dirname}/**/routes/*.route.*`);
  routes.map(route => register(route, router));

  registerStatus(router);
}

function register(routePath: string, router: Router) {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
  const route = require(routePath);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
  route.register(router);
}

export function validateReqSchema(req: Request, res: Response, next: NextFunction): void {
  const validationErrors = validationResult(req);
  if (validationErrors.isEmpty()) {
    next();

    return;
  }
  const result = new Result<null>();
  result.setStatusCode(httpStatus.UNPROCESSABLE_ENTITY);

  validationErrors.array().map((err: ValidationError) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    result.addError({ [err.param]: err.msg });
    result.addMessage(`${err.param}: ${err.msg}`);

    return null;
  });

  res.status(result.statuscode).json(result);
}
