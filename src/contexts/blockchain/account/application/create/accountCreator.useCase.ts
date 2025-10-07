import { LocaleService, Result } from "@keo/domain";
import { KmsRepository } from "src/contexts/shared/domain/kms.repository";
import { BlockchainService } from "../../../../shared/domain/blockchain.service";
import { Account, PrimitivesAccount } from "../../domain/account.aggregate";
import { AccountRepository } from "../../domain/account.repository";

export class AccountCreator {
  constructor(
    private readonly repository: AccountRepository, 
    private readonly kmsRepository: KmsRepository,
    private readonly blockchainService: BlockchainService,
    private readonly localeService: LocaleService
  ) {}

  async run(params: { id: string, type: string }): Promise<Result<PrimitivesAccount>> {
    const result = new Result<PrimitivesAccount>();
    const blockchainAccount = await this.blockchainService.createAccount();
    const account = Account.fromPrimitives({
      id: params.id,
      type: params.type,
      address: blockchainAccount.address
    });
    await this.kmsRepository.saveKey(account.id.value, blockchainAccount.mnemonic ?? '');
    await this.repository.add(account);

    return result.setData(account.toPrimitives()).addMessage(this.localeService.translate('account.created'));
  }
}
