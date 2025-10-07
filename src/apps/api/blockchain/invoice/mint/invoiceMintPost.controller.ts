import { Result } from '@keo/domain';
import { Request } from 'express';
import { InvoiceAssetMinter } from 'src/contexts/blockchain/invoice/application/mintAsset/invoiceAssetMinter.useCase';
import { PrimitivesInvoice } from 'src/contexts/blockchain/invoice/domain/invoice.aggregate';
import { Controller } from '../../../controller';

type InvoiceMintPostRequest = Request & {
  body: {
    id: string;
    amount: number;
    supplierAccountId: string;
  };
};
export class InvoiceMintPostController extends Controller<PrimitivesInvoice> {
  constructor(private readonly useCase: InvoiceAssetMinter) {
    super();
  }

  async handle(req: InvoiceMintPostRequest): Promise<Result<PrimitivesInvoice>> {
    const { id, amount, supplierAccountId } = req.body;
    
    return await this.useCase.run({ id, amount, supplierAccountId });
  }
}
