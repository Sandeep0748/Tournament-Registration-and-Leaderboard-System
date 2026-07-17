import { body, param } from 'express-validator';

export const createTournamentValidator = [
  body('name')
    .notEmpty()
    .withMessage('Tournament name is required')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Tournament name must be between 3 and 100 characters'),
  body('maxPlayers')
    .notEmpty()
    .withMessage('Max players is required')
    .isInt({ min: 1 })
    .withMessage('Max players must be greater than 0'),
];

export const registerPlayerValidator = [
  param('id')
    .notEmpty()
    .withMessage('Tournament ID is required')
    .isMongoId()
    .withMessage('Invalid tournament ID'),
  body('playerId')
    .notEmpty()
    .withMessage('Player ID is required')
    .isMongoId()
    .withMessage('Invalid player ID'),
];

export const submitScoreValidator = [
  param('id')
    .notEmpty()
    .withMessage('Tournament ID is required')
    .isMongoId()
    .withMessage('Invalid tournament ID'),
  body('playerId')
    .notEmpty()
    .withMessage('Player ID is required')
    .isMongoId()
    .withMessage('Invalid player ID'),
  body('score')
    .notEmpty()
    .withMessage('Score is required')
    .isInt({ min: 0 })
    .withMessage('Score must be greater than or equal to 0'),
];

export const getLeaderboardValidator = [
  param('id')
    .notEmpty()
    .withMessage('Tournament ID is required')
    .isMongoId()
    .withMessage('Invalid tournament ID'),
];

export const getPlayerRankValidator = [
  param('id')
    .notEmpty()
    .withMessage('Tournament ID is required')
    .isMongoId()
    .withMessage('Invalid tournament ID'),
  param('playerId')
    .notEmpty()
    .withMessage('Player ID is required')
    .isMongoId()
    .withMessage('Invalid player ID'),
];
