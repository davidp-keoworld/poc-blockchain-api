import { AggregateRoot } from "@keo/domain";
import { InvoiceAmount } from "./valueObjects/invoiceAmount.valueObject";
import { InvoiceAssetId } from "./valueObjects/invoiceAssetId.valueObject";
import { InvoiceId } from "./valueObjects/invoiceId.valueObject";
import { InvoiceStatus } from "./valueObjects/invoiceStatus.valueObject";
import { InvoiceSupplierAccountId } from "./valueObjects/invoiceSupplierAccountId.valueObject";

export interface PrimitivesInvoice {
  id: string;
  amount: number;
  status: string;
  supplierAccountId: string;
  assetId: number;
}

export class Invoice extends AggregateRoot {
  public id: InvoiceId;
  public amount: InvoiceAmount;
  public status: InvoiceStatus;
  public supplierAccountId: InvoiceSupplierAccountId;
  public assetId: InvoiceAssetId;

  constructor(id: InvoiceId, amount: InvoiceAmount, status: InvoiceStatus, supplierAccountId: InvoiceSupplierAccountId, assetId: InvoiceAssetId) {
    super();
    this.id = id;
    this.amount = amount;
    this.status = status;
    this.supplierAccountId = supplierAccountId;
    this.assetId = assetId;
  }

  static fromPrimitives(data: PrimitivesInvoice): Invoice {
    return new Invoice(
      new InvoiceId(data.id),
      new InvoiceAmount(data.amount),
      new InvoiceStatus(data.status),
      new InvoiceSupplierAccountId(data.supplierAccountId),
      new InvoiceAssetId(data.assetId))
  }

  toPrimitives(): PrimitivesInvoice {
    return {
      id: this.id.value,
      amount: this.amount.value,
      status: this.status.value,
      supplierAccountId: this.supplierAccountId.value,
      assetId: this.assetId.value
    }
  }
}