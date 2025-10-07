import { StringValueObject } from '@keo/domain';
import { InvoiceStatusInvalidValueError } from '../errors/invoiceStatusInvalidValue.error';

export enum InvoiceStatesEnum {
  PENDING = 'PENDING',
  SUPPLIER_APPROVED = 'SUPPLIER_APPROVED',
  DISBURSED = 'DISBURSED',
  REPAID = 'REPAID'
}

export class InvoiceStatus extends StringValueObject {
  constructor(value: string) {
    super(value);
    this.ensureValidSource(value);
  }

  private ensureValidSource(value: string): void {
    if (!Object.values(InvoiceStatesEnum).includes(value as InvoiceStatesEnum)) {
      throw new InvoiceStatusInvalidValueError();
    }
  }
}
