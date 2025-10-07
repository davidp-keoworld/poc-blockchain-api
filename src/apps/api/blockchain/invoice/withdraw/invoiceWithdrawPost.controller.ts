import { Result } from '@keo/domain';
import { Request } from 'express';
import { InvoiceWithdrawer } from 'src/contexts/blockchain/invoice/application/withdraw/invoiceWithdrawer.useCase';
import { PrimitivesInvoice } from 'src/contexts/blockchain/invoice/domain/invoice.aggregate';
import { Controller } from '../../../controller';

type InvoiceWithdrawPostRequest = Request & {
  params: {
    id: string;
  }
};
export class InvoiceWithdrawPostController extends Controller<PrimitivesInvoice> {
  constructor(private readonly useCase: InvoiceWithdrawer) {
    super();
  }

  async handle(req: InvoiceWithdrawPostRequest): Promise<Result<PrimitivesInvoice>> {
    const { id } = req.params;
    
    return await this.useCase.run(id);
  }
}
