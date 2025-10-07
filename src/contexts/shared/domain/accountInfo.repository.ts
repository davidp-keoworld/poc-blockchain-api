import { Nullable } from "@keo/domain";

export interface AccountInfoRepository {
  find(accountId: string): Promise<Nullable<AccountInfo>>;
}

export interface AccountInfo {
  address: string;
}