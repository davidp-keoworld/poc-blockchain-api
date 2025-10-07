import { Result } from '@keo/domain';
import { Request } from 'express';
import { AccountCreator } from 'src/contexts/blockchain/account/application/create/accountCreator.useCase';
import { PrimitivesAccount } from '../../../../../contexts/blockchain/account/domain/account.aggregate';
import { Controller } from '../../../controller';

type AccountPostRequest = Request & {
  body: {
    id: string;
    type: string;
  };
};
export class AccountPostController extends Controller<PrimitivesAccount> {
  constructor(private readonly useCase: AccountCreator) {
    super();
  }

  async handle(req: AccountPostRequest): Promise<Result<PrimitivesAccount>> {
    const { id, type } = req.body;
    
    return await this.useCase.run({ id, type });
  }
}
