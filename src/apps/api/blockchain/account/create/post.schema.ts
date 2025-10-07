import { body } from 'express-validator';

export const postSchema = [
  body('id').exists().isString().isUUID(),
  body('type').exists(),
];
