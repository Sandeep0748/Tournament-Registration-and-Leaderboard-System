import express from 'express';
import { createPlayer, searchPlayers } from '../controllers/playerController.js';
import { createPlayerValidator } from '../validators/playerValidator.js';
import validate from '../middleware/validate.js';

const router = express.Router();

router.post('/', createPlayerValidator, validate, createPlayer);
router.get('/search', searchPlayers);

export default router;
