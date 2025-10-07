import { Logger } from "@keo/domain";
import { Account } from "../../domain/account.aggregate";
import { AccountRepository } from "../../domain/account.repository";

export class MockAccountRepository implements AccountRepository {
  constructor(private readonly logger: Logger) {}
  
  add(account: Account): Promise<Account> {
    this.logger.info('mock add account', account.toPrimitives(), JSON.stringify(account.toPrimitives()));
    return new Promise<Account>((resolve)=>{
      resolve(account);
    });
  }
}