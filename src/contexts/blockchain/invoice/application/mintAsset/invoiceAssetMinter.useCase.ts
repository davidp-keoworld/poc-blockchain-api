import { LocaleService, Result } from "@keo/domain";
import { BlockchainService } from "src/contexts/shared/domain/blockchain.service";
import { KmsRepository } from "src/contexts/shared/domain/kms.repository";
import { Invoice, PrimitivesInvoice } from "../../domain/invoice.aggregate";
import { InvoiceRepository } from "../../domain/invoice.repository";
import { InvoiceStatesEnum } from "../../domain/valueObjects/invoiceStatus.valueObject";

export class InvoiceAssetMinter {
  constructor(
    private readonly repository: InvoiceRepository,
    private readonly kmsRepository: KmsRepository,
    private readonly blockchainService: BlockchainService,
    private readonly localeService: LocaleService
  ) {}

  async run(params: { id: string, amount: number, supplierAccountId: string }): Promise<Result<PrimitivesInvoice>> {
    const result = new Result<PrimitivesInvoice>();
    const lenderKey = await this.kmsRepository.getKey("bbcaf88b-a5e6-45f6-a857-9cbbdb565cb7");
    if (!lenderKey) {
      throw new Error('SecretKeyNotExistsError');
    }
    const reserveAddress = '4QUNYQIYZ3FPHTUI5ND54GH3MAKIEXNAUQYZ3NIKEK5MEOO73KRFGNSG4E';
    const asset = await this.blockchainService.createAssetByMnemonic(lenderKey, params.amount, reserveAddress);
    const invoice = Invoice.fromPrimitives({ 
      id: params.id, 
      amount: params.amount,
      supplierAccountId: params.supplierAccountId,
      assetId: Number(asset.assetId),
      status: InvoiceStatesEnum.PENDING 
    });
    await this.repository.add(invoice);
    
    return result.setData(invoice.toPrimitives()).addMessage(this.localeService.translate('invoice.minted'));
  }
}