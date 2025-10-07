import { LocaleService, Result } from "@keo/domain";
import { AccountInfoRepository } from "src/contexts/shared/domain/accountInfo.repository";
import { BlockchainService } from "src/contexts/shared/domain/blockchain.service";
import { KmsRepository } from "src/contexts/shared/domain/kms.repository";
import { PrimitivesInvoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceId } from "../../domain/valueObjects/invoiceId.valueObject";
import { InvoiceStatesEnum, InvoiceStatus } from "../../domain/valueObjects/invoiceStatus.valueObject";

export class InvoiceTransferApprover {
  constructor(
    private readonly repository: InvoiceRepository,
    private readonly accountRepository: AccountInfoRepository,
    private readonly kmsRepository: KmsRepository,
    private readonly blockchainService: BlockchainService,
    private readonly localeService: LocaleService,
  ) {}
  
  async run(id: string): Promise<Result<PrimitivesInvoice>> {
    const result = new Result<PrimitivesInvoice>();
    const invoice = await this.repository.findById(new InvoiceId(id));
    if (!invoice) {
      throw new Error('InvoiceNotExistsError');
    }
    const supplierAccount = await this.accountRepository.find(invoice.supplierAccountId.value);
    if (!supplierAccount) {
      throw new Error('AccountNotExistsError');
    }
    const supplierKey = await this.kmsRepository.getKey(invoice.supplierAccountId.value);
    if (!supplierKey) {
      throw new Error('SecretKeyNotExistsError');
    }
    const lenderKey = await this.kmsRepository.getKey("bbcaf88b-a5e6-45f6-a857-9cbbdb565cb7");
    if (!lenderKey) {
      throw new Error('SecretKeyNotExistsError');
    }
    const assetId = invoice.assetId;
    await this.blockchainService.optInAsset(supplierKey, assetId.value);
    await this.blockchainService.transferAsset(lenderKey, supplierAccount.address, assetId.value, invoice.amount.value);
    invoice.status = new InvoiceStatus(InvoiceStatesEnum.SUPPLIER_APPROVED);
    await this.repository.update(invoice);

    return result.setData(invoice.toPrimitives()).addMessage(this.localeService.translate('invoice.asset.transfered'))
  }
}