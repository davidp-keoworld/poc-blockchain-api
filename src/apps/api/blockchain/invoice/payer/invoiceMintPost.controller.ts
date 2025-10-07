import { Result } from '@keo/domain';
import { Request } from 'express';
import { InvoiceTransferApprover } from 'src/contexts/blockchain/invoice/application/transferApprove/invoiceTransferApprover.useCase';
import { PrimitivesInvoice } from 'src/contexts/blockchain/invoice/domain/invoice.aggregate';
import { Controller } from '../../../controller';

type InvoicePayPostRequest = Request & {
  params: {
    id: string;
  }
};
export class InvoicePayPostController extends Controller<PrimitivesInvoice> {
  constructor(private readonly useCase: InvoiceTransferApprover) {
    super();
  }

  async handle(req: InvoicePayPostRequest): Promise<Result<PrimitivesInvoice>> {
    const { id } = req.params;
    
    return await this.useCase.run(id);
  }
}
