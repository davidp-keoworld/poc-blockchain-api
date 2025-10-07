import { Config } from '@keo/domain';
import { TypeOrmConfig } from '@keo/persistence';

export class TypeOrmConfigFactory {
  static createConfig(config: Config): TypeOrmConfig {
    return {
      connectionString: 'postgresql://keo:K30!@localhost:5432/invoicesdb', //config.get<string>('PG_CONNECTION_STRING') ?? '',
      schema: 'oltp' // config.get<string>('PG_SCHEMA') ?? ''
    };
  }
}
