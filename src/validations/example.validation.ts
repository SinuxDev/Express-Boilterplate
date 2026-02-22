import { body, param } from 'express-validator';

export const exampleValidation = {
  create: [
    body('name')
      .notEmpty()
      .withMessage('Name is required')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters'),
    body('email')
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Invalid email format')
      .normalizeEmail(),
  ],

  update: [
    param('id').isMongoId().withMessage('Invalid ID format'),
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters'),
    body('email')
      .optional()
      .isEmail()
      .withMessage('Invalid email format')
      .normalizeEmail(),
  ],

  getById: [param('id').isMongoId().withMessage('Invalid ID format')],

  delete: [param('id').isMongoId().withMessage('Invalid ID format')],
};
