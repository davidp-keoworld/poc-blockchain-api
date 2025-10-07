export interface BlockchainService {
  createAccount(): Promise<BlockchainAccount>;
  createAssetByMnemonic(mnemonic: string, amount: number, reserveAddress: string): Promise<BlockchainAsset>;
  getAccountInfo(mnemonic: string): Promise<BlockchainAccount>;
  optInAsset(mnemonic: string, assetId: number): Promise<void>;
  transferAsset(mnemonic: string, receiver: string, assetId: number, amount: number): Promise<void>;
}

export class BlockchainAccount {
  address: string;
  mnemonic: string;
  publicKey: string;
  secretKey?: string;
  amount?: number;
  assets?: BlockchainAsset[];
  
  constructor({ address, mnemonic, publicKey, secretKey, amount, assets }: { address: string, mnemonic: string, publicKey: string, secretKey?: string, amount?: number, assets?: BlockchainAsset[] }) {
    this.mnemonic = mnemonic;
    this.address = address;
    this.publicKey = publicKey;
    this.secretKey = secretKey;
    this.amount = amount;
    this.assets = assets;
  }
}

export class BlockchainAsset {
  assetId: string;
  amount: number;
  isFrozen: boolean;
  
  constructor({ assetId, amount, isFrozen }: { assetId: string, amount: number, isFrozen: boolean }) {
    this.assetId = assetId;
    this.amount = amount;
    this.isFrozen = isFrozen;
  }
}