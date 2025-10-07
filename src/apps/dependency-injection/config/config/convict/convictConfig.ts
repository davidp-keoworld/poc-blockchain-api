import { Config, Nullable, Primitives } from "@keo/domain";
import convict from "convict";
import dotenv from "dotenv";

dotenv.config();

/* Currently useless - adding to not break posgresql classes */
export class ConvictConfig implements Config {
  private config: any;

  constructor(){
    this.config = convict({
      algodToken: {
        doc: 'Algorand configuration',
        format: '*',
        default: '',
        env: 'ALGOD_TOKEN'
      },
      algodServer: {
        doc: 'Algorand configuration',
        format: '*',
        default: '',
        env: 'ALGOD_SERVER'
      },
      algodPort: {
        doc: 'Algorand configuration',
        format: '*',
        default: '',
        env: 'ALGOD_PORT'
      },
    }); 
  }

  public get<T = Primitives>(key: string): Nullable<T> {
    try {
      return this.config.get(key) as any;
    }
    catch (error) {
      return null;
    }
  }

  async load(): Promise<void> {
    this.config.load();
  }
}