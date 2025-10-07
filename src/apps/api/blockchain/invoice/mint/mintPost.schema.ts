import { body } from 'express-validator';

export const mintPostSchema = [
  body('id').exists().isString().isUUID(),
  body('amount').exists().isNumeric(),
  body('supplierAccountId').exists().isString()
];
