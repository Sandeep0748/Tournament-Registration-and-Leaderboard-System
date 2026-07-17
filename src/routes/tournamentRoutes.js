import express from 'express';
import {
  createTournament,
  registerPlayer,
  submitScore,
  getLeaderboard,
  getPlayerRank,
} from '../controllers/tournamentController.js';
import {
  createTournamentValidator,
  registerPlayerValidator,
  submitScoreValidator,
  getLeaderboardValidator,
  getPlayerRankValidator,
} from '../validators/tournamentValidator.js';
import validate from '../middleware/validate.js';

const router = express.Router();

router.post('/', createTournamentValidator, validate, createTournament);
router.post('/:id/register', registerPlayerValidator, validate, registerPlayer);
router.post('/:id/score', submitScoreValidator, validate, submitScore);
router.get('/:id/leaderboard', getLeaderboardValidator, validate, getLeaderboard);
router.get('/:id/player/:playerId', getPlayerRankValidator, validate, getPlayerRank);

export default router;
