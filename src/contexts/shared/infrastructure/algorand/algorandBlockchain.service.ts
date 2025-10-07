import algosdk from "algosdk";
import { BlockchainAccount, BlockchainAsset, BlockchainService } from "../../domain/blockchain.service";
import { AlgodClientConfiguration } from "./algorandClientConfiguration";

export class AlgorandBlockchainService implements BlockchainService {
  private _client: algosdk.Algodv2;

  constructor(clientConfig: AlgodClientConfiguration) {
    this._client = new algosdk.Algodv2(clientConfig.token, clientConfig.server, clientConfig.port);
  }

  async createAccount(): Promise<BlockchainAccount> {
    const account = await algosdk.generateAccount(); 
    const secretKeyBase64 = Buffer.from(account.sk).toString("base64");

    return new BlockchainAccount({
      address: account.addr.toString(),
      mnemonic: algosdk.secretKeyToMnemonic(account.sk),
      publicKey: account.addr.publicKey.toString(),
      secretKey: secretKeyBase64
    })
  }

  async createAssetByMnemonic(mnemonic: string, amount: number, reserveAddress: string): Promise<BlockchainAsset> {
    const creator = this.getAccountFromMnemonic(mnemonic);
    console.log({ creator, amount });
    const suggestedParams = await this.getSuggestedTransactionParams();
    const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
      suggestedParams,
      sender: creator.addr.toString(),
      defaultFrozen: false,
      unitName: 'KBRL_INV',
      assetName: 'Brasil Real Invoice Asset',
      manager: creator.addr.toString(),
      reserve: reserveAddress,
      freeze: creator.addr.toString(),
      clawback: creator.addr.toString(),
      assetURL: 'http://path/to/my/asset/details',
      total: amount,
      decimals: 0,
    });  
    const signedTxn = this.signTransaction(txn, creator);
    const result = await this.sendSignedTransaction(signedTxn);
    const assetIndex = result['assetIndex'];
    console.log(`Asset ID created: ${assetIndex}`);

    return new BlockchainAsset({
      assetId: String(assetIndex),
      amount,
      isFrozen: false
    });
  }

  async optInAsset(mnemonic: string, assetId: number) {
    const receiver = this.getAccountFromMnemonic(mnemonic);
    const suggestedParams = await this._client.getTransactionParams().do();
    const optInTxn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
      sender: receiver.addr,
      receiver: receiver.addr, // Opt-in a sí mismo
      assetIndex: assetId,
      amount: 0, // Opt-in siempre es con amount = 0
      suggestedParams,
    });
    const signedTxn = optInTxn.signTxn(receiver.sk);
    await this.sendSignedTransaction(signedTxn);
  }

  async transferAsset(senderMnemonic: string, receiverAddress: string, assetId: number, amount: number){
    const sender = this.getAccountFromMnemonic(senderMnemonic);
    const suggestedParams = await this._client.getTransactionParams().do();
    const transferTxn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
      sender: sender.addr,
      receiver: receiverAddress,
      assetIndex: assetId,
      amount,
      suggestedParams,
    });
    const signedTxn = transferTxn.signTxn(sender.sk);
    await this.sendSignedTransaction(signedTxn);
  }

  async sendSignedTransaction(signedTxn: Uint8Array): Promise<algosdk.modelsv2.PendingTransactionResponse>{
    const data = await this._client.sendRawTransaction(signedTxn).do();
    console.log(`Transacción enviada. ID: ${data.txid}`, data);
    const result = await algosdk.waitForConfirmation(this._client, data.txid, 3);
    console.log("Transacción confirmada:", result);

    return result;
  }

  async getAccountInfo(mnemonic: string): Promise<BlockchainAccount> {
    console.log({ mnemonic });
    const account = this.getAccountFromMnemonic(mnemonic);
    const accountInfo = await this._client.accountInformation(account.addr.toString()).do();
    console.log({ accountInfo });
    const rawAssets = accountInfo.assets;
    const assets = rawAssets?.map((asset) => {
      console.log(`Asset ID: ${asset['assetId']}`);
      console.log(`Amount: ${asset['amount']}`);
      console.log({asset});
      return new BlockchainAsset({
        assetId: String(asset['assetId']),
        amount: Number(asset['amount']),
        isFrozen: Boolean(asset['isFrozen']) 
      })
    });

    return new BlockchainAccount({
      address: account.addr.toString(),
      mnemonic: mnemonic,
      publicKey: account.addr.publicKey.toString(),
      amount: Number(accountInfo?.amount),
      assets
    });
  }

  private getAccountFromMnemonic(mnemonic: string): algosdk.Account {
    return algosdk.mnemonicToSecretKey(mnemonic);
  }

  private signTransaction(txn: algosdk.Transaction, account: algosdk.Account): Uint8Array {
    return txn.signTxn(account.sk);
  }

  private async getSuggestedTransactionParams(): Promise<algosdk.SuggestedParams> {
    return await this._client.getTransactionParams().do();
  }
}