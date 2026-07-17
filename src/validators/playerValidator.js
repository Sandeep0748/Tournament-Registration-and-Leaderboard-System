import { body } from 'express-validator';

export const createPlayerValidator = [
  body('name')
    .notEmpty()
    .withMessage('Player name is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Player name must be between 2 and 50 characters'),
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('country')
    .notEmpty()
    .withMessage('Country is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Country must be between 2 and 50 characters'),
];
