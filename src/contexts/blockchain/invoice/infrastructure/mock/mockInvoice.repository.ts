import { Nullable } from "@keo/domain";
import { Invoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceId } from "../../domain/valueObjects/invoiceId.valueObject";
import { InvoiceSupplierAccountId } from "../../domain/valueObjects/invoiceSupplierAccountId.valueObject";

export class MockInvoiceRepository implements InvoiceRepository {
  private invoices: { [key: string]: Invoice } = {
    "28bc673c-8b75-4b1a-a693-b92e7daf5f62": Invoice.fromPrimitives({
      "id": "28bc673c-8b75-4b1a-a693-b92e7daf5f62",
      "amount": 1500,
      "status": "PENDING",
      "supplierAccountId": "dff2cd32-6e38-403f-9a88-961593954872",
      "assetId": 735281315
    }),
    "e1b5ded3-4f9f-40dd-a25c-79a6e3da34ac": Invoice.fromPrimitives({
      "id": "28bc673c-8b75-4b1a-a693-b92e7daf5f62",
      "amount": 2500,
      "status": "PENDING",
      "supplierAccountId": "dff2cd32-6e38-403f-9a88-961593954872",
      "assetId": 735290471
    })
  };
  
  add(invoice: Invoice): Promise<Invoice> {
    console.log({invoice});
    return new Promise((resolve)=>resolve(invoice));
  }
  update(invoice: Invoice): Promise<Invoice> {
    console.log({invoice});
    return new Promise((resolve)=>resolve(invoice));
  }
  find(invoiceId: InvoiceId): Promise<Nullable<Invoice>> {
    return new Promise((resolve)=>resolve(this.invoices[invoiceId.value] ?? null));
  }
  
  findById(invoiceId: InvoiceId): Promise<Nullable<Invoice>> {
    return new Promise((resolve) => resolve(this.invoices[invoiceId.value] ?? null));
  }

  findBySupplier(supplierAccount: InvoiceSupplierAccountId): Promise<Invoice[]> {
    const invoices = Object.values(this.invoices).filter(invoice => invoice.supplierAccountId.value === supplierAccount.value);
    return new Promise((resolve) => resolve(invoices));
  }
}