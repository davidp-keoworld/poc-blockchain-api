import { AggregateRoot } from "@keo/domain";
import { AccountAddress } from "./valueObjects/accountAddress.valueObject";
import { AccountId } from "./valueObjects/accountId.valueObject";
import { AccountType } from "./valueObjects/accountType.valueObject";

export interface PrimitivesAccount {
  id: string;
  type: string;
  address: string;
}

export class Account extends AggregateRoot {
  public id: AccountId;
  public type: AccountType;
  public address: AccountAddress;

  constructor(id: AccountId, type: AccountType, address: AccountAddress) {
    super();
    this.id = id;
    this.type = type;
    this.address = address;
  }

  static fromPrimitives(data: PrimitivesAccount): Account {
    return new Account(new AccountId(data.id), new AccountType(data.type), new AccountAddress(data.address));
  }

  toPrimitives(): PrimitivesAccount {
    return {
      id: this.id.value,
      type: this.type.value,
      address: this.address.value
    };
  }
}
