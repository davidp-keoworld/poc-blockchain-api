import { query } from 'express-validator';

export const getBySupplierSchema = [
  query('supplierAccountId').exists().isString()
];
