import { AlgodClientConfiguration } from "../../../../../contexts/shared/infrastructure/algorand/algorandClientConfiguration";

export class AlgorandClientFactory {
  static createClient(): AlgodClientConfiguration {
    return {
      token: process.env.ALGOD_TOKEN ?? '',
      server: process.env.ALGOD_SERVER ?? '',
      port: process.env.ALGOD_PORT ?? ''
    };
  }
}