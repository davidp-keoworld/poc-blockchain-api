import { Nullable } from "@keo/domain";
import { EntitySchema, TypeOrmRepository } from "@keo/persistence";
import { KmsRepository } from "../../domain/kms.repository";

export class TypeOrmKmsRepository extends TypeOrmRepository<object> implements KmsRepository {
  public async getKey(name: string): Promise<Nullable<string>> {
    const client = await this.client();
    const queryBuilder = client.createQueryBuilder();
    const record = await queryBuilder
      .select("value")
      .from("oltp.temp_kms", "kms")
      .where("key = :name", { name })
      .getRawOne();
    if (record?.value) {
      const decodedValue = Buffer.from(record.value, 'base64').toString('utf-8');
      return decodedValue;
    }
    
    return null;
  }

  public async saveKey(name: string, value: string): Promise<void> {
    const client = await this.client();
    const queryBuilder = client.createQueryBuilder();
    const base64Value = Buffer.from(value).toString('base64');
  
    await queryBuilder
      .insert()
      .into('oltp.temp_kms')
      .values({ key: name, value: base64Value, createdAt: new Date(), updatedAt: new Date() })
      .execute();
  }

  protected entitySchema(): EntitySchema<object> {
    throw new Error('Method not implemented.');
  }
}