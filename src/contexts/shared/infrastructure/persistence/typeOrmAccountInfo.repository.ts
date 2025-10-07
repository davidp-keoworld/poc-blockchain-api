import { Nullable } from "@keo/domain";
import { EntitySchema, TypeOrmRepository } from "@keo/persistence";
import { AccountInfo, AccountInfoRepository } from "../../domain/accountInfo.repository";

export class TypeOrmAccountInfoRepository extends TypeOrmRepository<object> implements AccountInfoRepository {
  async find(id: string): Promise<Nullable<AccountInfo>> {
    const client = await this.client();
    const queryBuilder = client.createQueryBuilder();
    const account: Nullable<{
      address: string;
    }> = await queryBuilder
      .select(['a.address AS address'])
      .from('oltp.accounts', 'a')
      .where('a.id = :id', { id })
      .getRawOne();
    if (!account) {
      return null;
    }

    return { address: account.address };
  }
  
  protected entitySchema(): EntitySchema<object> {
    throw new Error('Method not implemented.');
  }
}
