import { Account } from "./account.aggregate";

export interface AccountRepository {
  add(account: Account): Promise<Account>;
}
