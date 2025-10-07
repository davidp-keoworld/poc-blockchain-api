import { Nullable } from "@keo/domain";
import { EntitySchema, TypeOrmRepository } from "@keo/persistence";
import { Invoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceId } from "../../domain/valueObjects/invoiceId.valueObject";
import { InvoiceSupplierAccountId } from "../../domain/valueObjects/invoiceSupplierAccountId.valueObject";
import { InvoiceEntity } from "./typeorm/invoice.entity";

export class TypeOrmInvoiceRepository extends TypeOrmRepository<Invoice> implements InvoiceRepository {
  public async add(invoice: Invoice): Promise<Invoice> {
    return this.persist<Invoice>(invoice);
  }

  public async update(invoice: Invoice): Promise<Invoice> {
    return this.persist<Invoice>(invoice);
  }

  public async findById(invoiceId: InvoiceId): Promise<Nullable<Invoice>> {
    const repository = await this.repository()
    const invoice = await repository.findOne({ where: { id: { value: invoiceId.value }}});

    if (invoice) {
      return new Invoice(invoice.id, invoice.amount, invoice.status, invoice.supplierAccountId, invoice.assetId);
    }
  }

  public async findBySupplier(supplierAccount: InvoiceSupplierAccountId): Promise<Invoice[]> {
    const repository = await this.repository()

    return repository.find({ where: { supplierAccountId: { value: supplierAccount.value }}})
  }

  protected entitySchema(): EntitySchema<Invoice> {
    return InvoiceEntity;
  }
}