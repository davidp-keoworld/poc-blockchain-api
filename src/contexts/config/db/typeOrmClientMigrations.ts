import { DataSource } from 'typeorm';
import config from '..';


export default new DataSource({
  name: 'db-migrations',
  type: 'postgres',
  url: config.get('pgConnectionString'),
  synchronize: false,
  logging: config.get('env') !== 'production',
  schema: config.get('pgSchema'),
  entities: [],
  migrations: [`db/migrations/*{.js,.ts}`],
  migrationsTableName: 'ms_template_migrations'
});
