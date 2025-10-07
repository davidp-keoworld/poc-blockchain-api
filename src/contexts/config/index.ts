import convict from 'convict';
import dotenv from 'dotenv';

dotenv.config();

const config = convict({
  env: {
    doc: 'The application environment.',
    format: ['production', 'dev', 'staging', 'test'],
    default: 'dev',
    env: 'NODE_ENV'
  },
  googleApplicationCredentials: {
    doc: 'Path to the Google Application Credentials file.',
    format: '*',
    default: './sa.json'
  },
  pgConnectionString: {
    doc: 'PostgreSQL connection string.',
    format: '*',
    default: '',
    env: 'PG_CONNECTION_STRING'
  },
  pgSchema: {
    doc: 'PostgreSQL schema name.',
    format: '*',
    default: 'oltp',
    env: 'PG_SCHEMA'
  },
});

config.validate({ allowed: 'strict' });

export default config;
