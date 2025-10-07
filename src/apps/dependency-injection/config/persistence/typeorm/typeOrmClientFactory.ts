import { DataSource } from 'typeorm';

interface TypeOrmConfig {
  connectionString: string;
  schema: string;
}

export class TypeOrmClientFactory {
  static async createClient(contextName: string, config: TypeOrmConfig): Promise<DataSource> {
    const connection = new DataSource({
      name: contextName,
      type: 'postgres',
      url: config.connectionString,
      entities: [`${__dirname}/../../../../../contexts/**/infrastructure/persistence/typeorm/*{.js,.ts}`],
      synchronize: true,
      logging: true,
      schema: config.schema
    });

    return await connection.initialize();
  }
}
