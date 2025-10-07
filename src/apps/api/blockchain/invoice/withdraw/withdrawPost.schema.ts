import { param } from 'express-validator';

export const withdrawPostSchema = [
  param('id').exists().isString().isUUID()
];
