import Tournament from '../models/Tournament.js';
import Player from '../models/Player.js';
import Registration from '../models/Registration.js';
import Score from '../models/Score.js';
import ApiError from '../utils/ApiError.js';

export const createTournament = async (req, res, next) => {
  try {
    const { name, maxPlayers } = req.body;

    const tournament = await Tournament.create({
      name,
      maxPlayers,
    });

    res.status(201).json({
      success: true,
      message: 'Tournament created successfully',
      data: tournament,
    });
  } catch (error) {
    next(error);
  }
};

export const registerPlayer = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId } = req.body;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, 'Tournament not found');
    }

    const player = await Player.findById(playerId);
    if (!player) {
      throw new ApiError(404, 'Player not found');
    }

    const existingRegistration = await Registration.findOne({
      player: playerId,
      tournament: tournamentId,
    });

    if (existingRegistration) {
      throw new ApiError(409, 'Player already registered for this tournament');
    }

    const registrationCount = await Registration.countDocuments({
      tournament: tournamentId,
    });

    if (registrationCount >= tournament.maxPlayers) {
      throw new ApiError(400, 'Tournament is full');
    }

    await Registration.create({
      player: playerId,
      tournament: tournamentId,
    });

    res.status(200).json({
      success: true,
      message: 'Player registered successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const submitScore = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId, score } = req.body;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, 'Tournament not found');
    }

    const player = await Player.findById(playerId);
    if (!player) {
      throw new ApiError(404, 'Player not found');
    }

    const registration = await Registration.findOne({
      player: playerId,
      tournament: tournamentId,
    });

    if (!registration) {
      throw new ApiError(400, 'Player is not registered for this tournament');
    }

    const existingScore = await Score.findOne({
      player: playerId,
      tournament: tournamentId,
    });

    if (existingScore) {
      existingScore.score = score;
      await existingScore.save();
    } else {
      await Score.create({
        player: playerId,
        tournament: tournamentId,
        score,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Score submitted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (req, res, next) => {
  try {
    const { id: tournamentId } = req.params;
    const { page = 1, limit = 10, sort = 'desc', search } = req.query;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, 'Tournament not found');
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    let query = { tournament: tournamentId };

    if (search) {
      const players = await Player.find({
        name: { $regex: search, $options: 'i' },
      }).select('_id');
      const playerIds = players.map((p) => p._id);
      query.player = { $in: playerIds };
    }

    const sortOrder = sort === 'asc' ? 1 : -1;

    const scores = await Score.find(query)
      .populate('player', 'name country')
      .sort({ score: sortOrder, createdAt: 1 })
      .skip(skip)
      .limit(limitNum);

    const totalScores = await Score.countDocuments(query);

    const allScores = await Score.find({ tournament: tournamentId })
      .populate('player', 'name country')
      .sort({ score: -1, createdAt: 1 });

    const leaderboard = scores.map((scoreEntry, index) => {
      const globalIndex = allScores.findIndex(
        (s) => s._id.toString() === scoreEntry._id.toString()
      );
      return {
        rank: globalIndex + 1,
        playerName: scoreEntry.player.name,
        country: scoreEntry.player.country,
        score: scoreEntry.score,
      };
    });

    res.status(200).json({
      success: true,
      data: leaderboard,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalScores / limitNum),
        totalItems: totalScores,
        itemsPerPage: limitNum,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPlayerRank = async (req, res, next) => {
  try {
    const { id: tournamentId, playerId } = req.params;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      throw new ApiError(404, 'Tournament not found');
    }

    const player = await Player.findById(playerId);
    if (!player) {
      throw new ApiError(404, 'Player not found');
    }

    const score = await Score.findOne({
      player: playerId,
      tournament: tournamentId,
    }).populate('player', 'name country');

    if (!score) {
      throw new ApiError(404, 'Score not found for this player in this tournament');
    }

    const allScores = await Score.find({ tournament: tournamentId })
      .sort({ score: -1, createdAt: 1 });

    const rank = allScores.findIndex(
      (s) => s._id.toString() === score._id.toString()
    ) + 1;

    res.status(200).json({
      success: true,
      data: {
        playerName: score.player.name,
        rank,
        score: score.score,
      },
    });
  } catch (error) {
    next(error);
  }
};
