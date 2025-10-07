import { Request, Response, Router } from "express";
import container from "../../../../dependency-injection";
import { validateReqSchema } from "../../../routes";
import { getBySupplierSchema } from "../getBySupplierAccount/getBySupplier.schema";
import { InvoiceGetBySupplierController } from "../getBySupplierAccount/invoiceGetBySupplier.controller";
import { InvoiceMintPostController } from "../mint/invoiceMintPost.controller";
import { mintPostSchema } from "../mint/mintPost.schema";
import { InvoicePayPostController } from "../payer/invoiceMintPost.controller";
import { payPostSchema } from "../payer/payPost.schema";
import { InvoiceWithdrawPostController } from "../withdraw/invoiceWithdrawPost.controller";
import { withdrawPostSchema } from "../withdraw/withdrawPost.schema";

export const register = (router: Router): void => {
  const relativeBaseUrl: string = '/invoices';

  const invoiceMintPostController = container.get<InvoiceMintPostController>('apps.api.invoice.mint.InvoiceMintPostController');
  const invoicePayPostController = container.get<InvoicePayPostController>('apps.api.invoice.pay.InvoicePayPostController');
  const invoiceGetBySupplierController = container.get<InvoiceGetBySupplierController>('apps.api.invoice.getBySupplier.InvoiceGetBySupplierController');
  const invoiceWithdrawPostController = container.get<InvoiceWithdrawPostController>('apps.api.invoice.withdraw.InvoiceWithdrawPostController');

  router.post(
    `${relativeBaseUrl}/mint`,
    mintPostSchema,
    validateReqSchema,
    (req: Request, res: Response): void => void invoiceMintPostController.run(req, res)
  );

  router.post(
    `${relativeBaseUrl}/:id/pay`,
    payPostSchema,
    validateReqSchema,
    (req: Request, res: Response): void => void invoicePayPostController.run(req, res)
  );

  router.post(
    `${relativeBaseUrl}/:id/withdraw`,
    withdrawPostSchema,
    validateReqSchema,
    (req: Request, res: Response): void => void invoiceWithdrawPostController.run(req, res)
  );

  router.get(
    `${relativeBaseUrl}/`,
    getBySupplierSchema,
    validateReqSchema,
    (req: Request, res: Response): void => void invoiceGetBySupplierController.run(req, res)
  );
}