import { LocaleService, Result } from "@keo/domain";
import { BlockchainService } from "src/contexts/shared/domain/blockchain.service";
import { KmsRepository } from "src/contexts/shared/domain/kms.repository";
import { PrimitivesInvoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceId } from "../../domain/valueObjects/invoiceId.valueObject";
import { InvoiceStatesEnum, InvoiceStatus } from "../../domain/valueObjects/invoiceStatus.valueObject";

export class InvoiceWithdrawer {
  constructor(
    private readonly repository: InvoiceRepository,
    private readonly kmsRepository: KmsRepository,
    private readonly blockchainService: BlockchainService,
    private readonly localeService: LocaleService,
  ) {}

  async run(invoiceId: string): Promise<Result<PrimitivesInvoice>> {
    const result = new Result<PrimitivesInvoice>();
    const invoice = await this.repository.findById(new InvoiceId(invoiceId));
    if (!invoice) {
      throw new Error('Invoice not found');
    }
    const supplierKey = await this.kmsRepository.getKey(invoice.supplierAccountId.value);
    if (!supplierKey) {
      throw new Error('SecretKeyNotExistsError');
    }
    const reserveAddress = "4QUNYQIYZ3FPHTUI5ND54GH3MAKIEXNAUQYZ3NIKEK5MEOO73KRFGNSG4E";
    const reserveKey = await this.kmsRepository.getKey('54675cf2-24ab-4228-8c8a-dc49853f372b');
    if (!reserveKey) {
      throw new Error('SecretKeyNotExistsError');
    }
    const assetId = invoice.assetId;
    await this.blockchainService.optInAsset(reserveKey, assetId.value);
    await this.blockchainService.transferAsset(supplierKey, reserveAddress, invoice.assetId.value, invoice.amount.value);
    invoice.status = new InvoiceStatus(InvoiceStatesEnum.DISBURSED); 
    await this.repository.update(invoice);

    return result.setData(invoice.toPrimitives()).addMessage(this.localeService.translate('invoice.asset.withdrawed'));
  }
}