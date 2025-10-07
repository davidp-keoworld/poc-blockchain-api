import { param } from 'express-validator';

export const payPostSchema = [
  param('id').exists().isString().isUUID()
];
