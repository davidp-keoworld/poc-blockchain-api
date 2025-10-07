import { StringValueObject } from "@keo/domain";
import { AccountTypeInvalidValueError } from "../errors/accountTypeInvalidValue.error";

export enum AccountTypesEnum {
  LENDER = 'LENDER',
  SUPPLIER = 'SUPPLIER',
  RESERVE = 'RESERVE'
}

export class AccountType extends StringValueObject {
  constructor(value: string) {
    super(value);
    this.validatesValue(value);
  }

  private validatesValue(value: string): void {
    if(!Object.values(AccountTypesEnum).includes(value as AccountTypesEnum)) {
      throw new AccountTypeInvalidValueError();
    }
  }
}