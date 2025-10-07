import { EntitySchema, TypeOrmRepository } from "@keo/persistence";
import { Account } from "../../domain/account.aggregate";
import { AccountRepository } from "../../domain/account.repository";
import { AccountEntity } from "./typeorm/account.entity";

export class TypeOrmAccountRepository extends TypeOrmRepository<Account> implements AccountRepository {
  public async add(account: Account): Promise<Account> {
    return this.persist<Account>(account);
  }
  
  protected entitySchema(): EntitySchema<Account> {
    return AccountEntity;
  }
}
