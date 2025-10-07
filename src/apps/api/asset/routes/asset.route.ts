import { Router } from "express";
import container from "../../../../apps/dependency-injection";
import { BlockchainService } from "../../../../contexts/shared/domain/blockchain.service";

export const register = (router: Router): void => {
  const blockchainService = container.get<BlockchainService>('shared.BlockchainService');

  router.get('/accounts/getByMnemonic', async (req, res) => {
    const { mnemonic } = req.query;
    const account = await blockchainService.getAccountInfo(String(mnemonic));
    
    res.send(account);
  });

  router.post('/assets/opt-in', async (req, res) => {
    const { mnemonic, assetId } = req.body;
    const account = await blockchainService.optInAsset(String(mnemonic), Number(assetId))
    
    res.send(account);
  });
}