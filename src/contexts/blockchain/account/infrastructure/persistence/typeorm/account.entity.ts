import { EntitySchema, ValueObjectTransformer } from "@keo/persistence";
import { Account } from "../../../domain/account.aggregate";
import { AccountAddress } from "../../../domain/valueObjects/accountAddress.valueObject";
import { AccountId } from "../../../domain/valueObjects/accountId.valueObject";
import { AccountType } from "../../../domain/valueObjects/accountType.valueObject";

export const AccountEntity = new EntitySchema<Account>({
  name: 'Account',
  tableName: 'accounts',
  columns: {
    id: {
      type: 'uuid',
      primary: true,
      transformer: ValueObjectTransformer(AccountId)
    },
    address: {
      type: 'varchar',
      transformer: ValueObjectTransformer(AccountAddress)
    },
    type: {
      type: 'varchar',
      transformer: ValueObjectTransformer(AccountType)
    },
  },
});