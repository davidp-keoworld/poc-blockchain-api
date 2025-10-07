import { Nullable } from "@keo/domain";
import { Invoice } from "./invoice.aggregate";
import { InvoiceId } from "./valueObjects/invoiceId.valueObject";
import { InvoiceSupplierAccountId } from "./valueObjects/invoiceSupplierAccountId.valueObject";

export interface InvoiceRepository {
  add(invoice: Invoice): Promise<Invoice>;
  update(invoice: Invoice): Promise<Invoice>;
  findById(invoiceId: InvoiceId): Promise<Nullable<Invoice>>;
  findBySupplier(supplierAccount: InvoiceSupplierAccountId): Promise<Invoice[]>;
}
