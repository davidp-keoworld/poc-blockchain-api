import { Result } from '@keo/domain';
import { Request } from 'express';
import { PrimitivesInvoice } from 'src/contexts/blockchain/invoice/domain/invoice.aggregate';
import { InvoiceGetBySupplier } from '../../../../../contexts/blockchain/invoice/application/getBySupplierAccount/invoiceGetBySupplierAccount.useCase';
import { Controller } from '../../../controller';

type InvoiceGetBySupplierRequest = Request & {
  query: {
    supplierAccountId: string
  }
};
export class InvoiceGetBySupplierController extends Controller<PrimitivesInvoice[]> {
  constructor(private readonly useCase: InvoiceGetBySupplier) {
    super();
  }

  async handle(req: InvoiceGetBySupplierRequest): Promise<Result<PrimitivesInvoice[]>> {
    const { supplierAccountId } = req.query;
    
    return await this.useCase.run(supplierAccountId);
  }
}
