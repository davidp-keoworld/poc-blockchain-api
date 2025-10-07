import { Result } from "@keo/domain";
import { Invoice, PrimitivesInvoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceSupplierAccountId } from "../../domain/valueObjects/invoiceSupplierAccountId.valueObject";

export class InvoiceGetBySupplier {
  constructor(private readonly invoiceRepository: InvoiceRepository) {}

  async run(supplierAccountId: string): Promise<Result<PrimitivesInvoice[]>> {
    const result = new Result<PrimitivesInvoice[]>;
    const invoiceSupplierAccount = new InvoiceSupplierAccountId(supplierAccountId);
    const invoices = await this.invoiceRepository.findBySupplier(invoiceSupplierAccount);
    const primitiveInvoices = invoices.map(itm => { 
      const invoice = new Invoice(itm.id, itm.amount, itm.status, itm.supplierAccountId, itm.assetId);
      return invoice.toPrimitives();
    });
    
    return result.setData(primitiveInvoices);
  }
}
