import { Request, Response, Router } from 'express';

export const registerStatus = (router: Router): void => {
  router.get('/_ah/start', (req: Request, res: Response) => res.send('ok'));
  router.get('/_ah/stop', (req: Request, res: Response) => res.send('ok'));
};
