import { Nullable } from "@keo/domain";

export interface KmsRepository {
  getKey(name: string): Promise<Nullable<string>>;
  saveKey(name: string, value: string): Promise<void>;
}
