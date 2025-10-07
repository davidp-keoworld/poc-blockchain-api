import { Request, Response, Router } from "express";
import container from "../../../../dependency-injection";
import { validateReqSchema } from "../../../routes";
import { AccountPostController } from "../create/accountPost.controller";
import { postSchema } from "../create/post.schema";

export const register = (router: Router): void => {
  const relativeBaseUrl: string = '/accounts';

  const accountPostController = container.get<AccountPostController>('apps.api.account.create.AccountPostController');

  router.post(
    `${relativeBaseUrl}/`,
    postSchema,
    validateReqSchema,
    (req: Request, res: Response): void => void accountPostController.run(req, res)
  );

}