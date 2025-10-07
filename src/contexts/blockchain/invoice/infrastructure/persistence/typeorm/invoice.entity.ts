import { EntitySchema, ValueObjectTransformer } from "@keo/persistence";
import { Invoice } from "../../../domain/invoice.aggregate";
import { InvoiceAmount } from "../../../domain/valueObjects/invoiceAmount.valueObject";
import { InvoiceAssetId } from "../../../domain/valueObjects/invoiceAssetId.valueObject";
import { InvoiceId } from "../../../domain/valueObjects/invoiceId.valueObject";
import { InvoiceStatus } from "../../../domain/valueObjects/invoiceStatus.valueObject";
import { InvoiceSupplierAccountId } from "../../../domain/valueObjects/invoiceSupplierAccountId.valueObject";

export const InvoiceEntity = new EntitySchema<Invoice>({
  name: 'Invoice',
  tableName: 'invoices',
  columns: {
    id: {
      type: 'uuid',
      primary: true,
      transformer: ValueObjectTransformer(InvoiceId)
    },
    supplierAccountId: {
      type: 'uuid',
      transformer: ValueObjectTransformer(InvoiceSupplierAccountId)
    },
    assetId: {
      type: 'integer',
      transformer: ValueObjectTransformer(InvoiceAssetId)
    },
    status: {
      type: 'varchar',
      transformer: ValueObjectTransformer(InvoiceStatus)
    },
    amount: {
      type: 'float',
      transformer: ValueObjectTransformer(InvoiceAmount)
    },
  },
  // relations: {
  //   account: {
  //     type: 'many-to-one',
  //     target: 'Account',
  //     joinColumn: {
  //       name: 'supplierAccountId',
  //       referencedColumnName: 'id',
  //     },
  //   },
  // },
});